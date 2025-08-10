import { reportError } from '@helpers/posthog.js';
import { supabase } from '@helpers/supabase-client';

export const setupNotificationsRealtime = async (setNotifications, posthog) => {
    try {
        const { data: existingNotifications, error } = await supabase
            .from('notifications')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) {
            reportError({
                error,
                source: 'notifications.setupNotificationsRealtime',
                posthog,
            });
        } else {
            setNotifications(existingNotifications || []);
        }
    } catch (error) {
        reportError({
            error,
            source: 'notifications.setupNotificationsRealtime',
        });
    }

    const channel = supabase
        .channel('notifications')
        .on(
            'postgres_changes',
            {
                event: '*',
                schema: 'public',
                table: 'notifications',
            },
            (payload) => {
                if (payload.eventType === 'INSERT') {
                    setNotifications((prev) => [payload.new, ...prev]);
                } else if (payload.eventType === 'UPDATE') {
                    setNotifications((prev) =>
                        prev.map((notification) => (notification.id === payload.new.id ? payload.new : notification))
                    );
                } else if (payload.eventType === 'DELETE') {
                    setNotifications((prev) => prev.filter((notification) => notification.id !== payload.old.id));
                }
            }
        )
        .subscribe();

    return () => {
        supabase.removeChannel(channel);
    };
};

export const markAllNotificationsAsRead = async (posthog) => {
    try {
        const { error } = await supabase.from('notifications').update({ status: 'read' }).eq('status', 'unread');

        if (error) {
            reportError({
                error,
                source: 'notifications.markAllNotificationsAsRead',
                posthog,
            });
            return { success: false, error };
        }

        return { success: true };
    } catch (error) {
        reportError({
            error,
            source: 'notifications.markAllNotificationsAsRead',
            posthog,
        });
        return { success: false, error };
    }
};
