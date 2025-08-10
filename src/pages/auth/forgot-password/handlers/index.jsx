import { showToast } from '@common/toasts';
import { reportError } from '@helpers/posthog';
import { supabase } from '@helpers/supabase-client';

export const handleSubmit = async (data, posthog, navigate) => {
    try {
        const { error } = await supabase.auth.resetPasswordForEmail(data.email, {
            redirectTo: `${window.location.origin}/auth/set/password/`,
        });

        if (error) {
            showToast('error', 'Forgot password failed', error.message);
        }
        showToast(
            'success',
            'Forgot password successful',
            'If your email is in our system, you will receive a link to reset your password shortly.'
        );
        navigate('/auth/login');
    } catch (err) {
        showToast('error', 'Forgot password failed', 'Something went wrong. Please try again.');
        reportError({
            error: err,
            source: 'forgot-password.handlers.handleSubmit',
            posthog,
        });
    }
};
