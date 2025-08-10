import { showToast } from '@common/toasts';
import { reportError } from '@helpers/posthog';
import { supabase } from '@helpers/supabase-client';

export const handleSubmit = async (data, posthog, navigate) => {
    try {
        const { error } = await supabase.auth.updateUser({
            password: data.password,
        });

        if (error) {
            if (error.message === 'Auth session missing!') {
                showToast(
                    'warning',
                    'Password reset expired',
                    'Your password reset has expired. Please request a new one.'
                );
                return navigate('/auth/login');
            }

            return showToast('error', 'Set password failed', error.message);
        }

        showToast('success', 'Password updated', 'Your password has been updated.');
        sessionStorage.removeItem('isRecovery');

        // Instead of using navigate, we use window.location.href as we want the user profile to be updated instead of having to query SB again.
        return (window.location.href = '/');
    } catch (err) {
        showToast('error', 'Set password failed', 'Something went wrong. Please try again.');
        reportError({
            error: err,
            source: 'set-password.handlers.handleSubmit',
            posthog,
        });
    }
};
