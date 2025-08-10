import { showToast } from '@common/toasts';
import { reportError } from '@helpers/posthog';
import { supabase } from '@helpers/supabase-client';

export const handleSubmit = async (formData, posthog, navigate, setNewUserOtpSent) => {
    try {
        const { error } = await supabase.functions.invoke('auth-register', {
            body: {
                email: formData.email,
                password: formData.password,
                confirmPassword: formData.confirmPassword,
                firstName: formData.firstName,
                lastName: formData.lastName,
                agreeToTerms: formData.agreeToTerms,
            },
        });

        if (error) {
            const errorResponse = await error.context.json();
            return showToast('error', errorResponse.error, errorResponse.details);
        }

        setNewUserOtpSent(true);
        showToast('success', 'Registration successful', 'Please check your email for a verification link.');
        navigate('/auth/login');
    } catch (err) {
        showToast('error', 'Register failed', 'Something went wrong. Please refresh the page and try again.');
        reportError({
            error: err,
            source: 'register.handlers.handleSubmit',
            posthog,
        });
    }
};
