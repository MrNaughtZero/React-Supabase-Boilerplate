import { showToast } from '@common/toasts';
import { reportError } from '@helpers/posthog';
import { supabase } from '@helpers/supabase-client';

export async function fetchAllUsers(posthog) {
    try {
        const {
            data: { session },
        } = await supabase.auth.getSession();

        if (!session) {
            showToast('error', 'No active session');
            return false;
        }

        const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/admin-users`, {
            method: 'GET',
            headers: {
                Authorization: `Bearer ${session.access_token}`,
                'Content-Type': 'application/json',
            },
        });

        const result = await response.json();

        if (!response.ok) {
            showToast('error', result.error || 'Failed to fetch users');
            return false;
        }

        return result.users || [];
    } catch (error) {
        reportError({
            error,
            source: 'admin-users.helpers.fetchAllUsers',
            posthog,
        });
        showToast('error', 'Failed to fetch users');
        return false;
    }
}
