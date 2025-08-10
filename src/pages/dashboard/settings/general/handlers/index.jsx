import { showToast } from '@common/toasts';
import { reportError } from '@helpers/posthog';
import { supabase } from '@helpers/supabase-client';

export const handleSubmit = async (
    formData,
    setHasDataChanged,
    user,
    setUser,
    posthog,
    setRefreshUserData,
    methods
) => {
    try {
        setRefreshUserData(false);
        const hasEmailChanged = formData.email !== user.profile.email.current;

        if (hasEmailChanged) {
            const sendOtp = await issueOtp(formData.email, posthog);

            if (!sendOtp) {
                return showToast('error', 'Email update failed', 'Something went wrong. Please try again.');
            }
        }

        const { error: profileError } = await supabase
            .from('profiles')
            .update({
                first_name: formData.firstName,
                last_name: formData.lastName,
            })
            .eq('id', user.uuid);

        if (profileError) {
            return showToast('error', 'Profile update failed', profileError.message);
        }

        setUser({
            ...user,
            profile: {
                ...user.profile,
                firstName: formData.firstName,
                lastName: formData.lastName,
                email: {
                    ...user.profile.email,
                    ...(hasEmailChanged && { newEmail: formData.email }),
                },
            },
        });

        methods.reset();
        methods.setValue('firstName', formData.firstName);
        methods.setValue('lastName', formData.lastName);

        setRefreshUserData(true);
        setHasDataChanged(false);

        return showToast('success', 'Settings updated', 'Your settings have been updated successfully.');
    } catch (err) {
        showToast('error', 'Update failed', 'Something went wrong. Please try again.');
        reportError({
            error: err,
            source: 'general-settings.handlers.handleSubmit',
            posthog,
        });
    }
};

export const issueOtp = async (email, posthog) => {
    try {
        const { error: authError } = await supabase.auth.updateUser(
            {
                email: email,
            },
            {
                emailRedirectTo: window.location.origin + '/settings/general?email_changed=true',
            }
        );

        if (authError) {
            return false;
        }

        return true;
    } catch (err) {
        reportError({
            error: err,
            source: 'general-settings.handlers.issueOtp',
            posthog,
        });
        return false;
    }
};

export const handleCancelEmailChange = async (user, setUser, posthog, setRefreshUserData) => {
    try {
        setRefreshUserData(false);

        const { error } = await supabase.rpc('cancel_email_change');

        if (error) {
            return showToast('error', 'Cancel failed', error.message || 'Something went wrong. Please try again.');
        }

        await supabase.auth.updateUser({});

        setUser({
            ...user,
            profile: {
                ...user.profile,
                email: {
                    ...user.profile.email,
                    newEmail: null,
                    canResendOtp: true,
                },
            },
        });

        setRefreshUserData(true);
        return showToast(
            'success',
            'Email change cancelled',
            'Your email change request has been cancelled successfully.'
        );
    } catch (err) {
        showToast('error', 'Cancel failed', 'Something went wrong. Please try again.');
        reportError({
            error: err,
            source: 'general-settings.handlers.handleCancelEmailChange',
            posthog,
        });
    }
};

export const handleResendEmailChange = async (user, setUser, posthog, setRefreshUserData) => {
    try {
        setRefreshUserData(false);

        const sendOtp = await issueOtp(user.profile.email.newEmail, posthog);
        if (!sendOtp) {
            return showToast('error', 'Resend failed', 'Something went wrong. Please try again.');
        }

        setUser({
            ...user,
            profile: {
                ...user.profile,
                email: {
                    ...user.profile.email,
                    canResendOtp: false,
                },
            },
        });

        setRefreshUserData(true);

        return showToast('success', 'Email sent', 'A new verification email has been sent to your new email address.');
    } catch (err) {
        showToast('error', 'Resend failed', 'Something went wrong. Please try again.');
        reportError({
            error: err,
            source: 'general-settings.handlers.handleResendEmailChange',
            posthog,
        });
    }
};
