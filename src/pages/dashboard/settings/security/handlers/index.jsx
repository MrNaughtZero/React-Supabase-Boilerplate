import { showToast } from '@common/toasts';
import { reportError } from '@helpers/posthog';
import { supabase } from '@helpers/supabase-client';

export const handleSubmit = async (data, setHasDataChanged, reset, posthog, setRefreshUserData) => {
    try {
        setRefreshUserData(false);

        const {
            data: { user },
            error: userError,
        } = await supabase.auth.getUser();

        if (userError || !user) {
            return showToast('error', 'Authentication error', 'Please sign in again to change your password.');
        }

        const { error: verifyError } = await supabase.auth.signInWithPassword({
            email: user.email,
            password: data.currentPassword,
        });

        if (verifyError) {
            return showToast('error', 'Invalid password', 'The current password you entered is incorrect.');
        }

        const { error: updateError } = await supabase.auth.updateUser({
            password: data.newPassword,
        });

        if (updateError) {
            return showToast('error', 'Password update failed', updateError.message);
        }

        setHasDataChanged(false);
        setRefreshUserData(true);
        reset();

        return showToast('success', 'Password updated', 'Your password has been updated successfully.');
    } catch (err) {
        showToast('error', 'Update failed', 'Something went wrong. Please try again.');
        reportError({
            error: err,
            source: 'security-settings.handlers.handleSubmit',
            posthog,
        });
    }
};
