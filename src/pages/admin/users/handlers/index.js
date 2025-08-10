import { showToast } from '@common/toasts';
import { reportError } from '@helpers/posthog';
import { supabase } from '@helpers/supabase-client';

export const handleUserUpdate = async (
    formData,
    selectedUser,
    setHasDataChanged,
    setSelectedUser,
    onUserUpdate,
    posthog
) => {
    try {
        const { error } = await supabase.functions.invoke('admin-update-user', {
            body: {
                userId: selectedUser.id,
                first_name: formData.first_name,
                last_name: formData.last_name,
                email: formData.email,
                role: formData.role,
            },
        });

        if (error) {
            const errorResponse = await error.context.json();
            showToast('error', errorResponse.error, errorResponse.details || 'Failed to update user.');
            return false;
        }

        showToast('success', 'User updated', 'User information has been updated successfully.');

        setHasDataChanged(false);
        setSelectedUser(null);

        if (onUserUpdate) {
            onUserUpdate();
        }

        return true;
    } catch (err) {
        showToast('error', 'Update failed', 'Something went wrong. Please try again.');
        reportError({
            error: err,
            source: 'admin-users.handlers.handleUserUpdate',
            posthog,
        });
        return false;
    }
};
