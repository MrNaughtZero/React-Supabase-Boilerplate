import { reportError } from './posthog';
import { supabase } from './supabase-client';

export const getCurrentUser = async (posthog) => {
    try {
        const {
            data: { user },
            error,
        } = await supabase.auth.getUser();

        if (error) {
            if (error.message !== 'Auth session missing!' && error.name !== 'AuthSessionMissingError') {
                reportError({
                    error,
                    source: 'auth.getCurrentUser',
                    posthog,
                });
            }
            return null;
        }

        if (!user) {
            return null;
        }

        const { data: profileData, error: profileError } = await supabase
            .from('profiles')
            .select('first_name, last_name, role')
            .eq('id', user.id)
            .single();

        if (profileError) {
            reportError({
                error: profileError,
                source: 'auth.getCurrentUser',
                posthog,
            });
            return null;
        }

        let canResendOtp = false;
        const currentTime = new Date();
        if (
            user.email_change_sent_at &&
            currentTime > new Date(new Date(user.email_change_sent_at).getTime() + 60 * 1000)
        ) {
            canResendOtp = true;
        }

        return {
            uuid: user.id,
            profile: {
                email: {
                    current: user.email,
                    newEmail: user.new_email,
                    canResendOtp: canResendOtp,
                },
                firstName: profileData.first_name,
                lastName: profileData.last_name,
                role: profileData.role,
            },
        };
    } catch (error) {
        // Don't report AuthSessionMissingError as it's expected when no session exists
        if (error.message !== 'Auth session missing!' && error.name !== 'AuthSessionMissingError') {
            reportError({
                error,
                source: 'auth.getCurrentUser',
                posthog,
            });
        }
        return null;
    }
};

export const handleLogout = async (posthog) => {
    try {
        await supabase.auth.signOut();
        window.location.href = '/auth/login';
    } catch (error) {
        reportError({
            error,
            source: 'auth.handleLogout',
            posthog,
        });
        window.location.href = '/auth/login';
    }
};
