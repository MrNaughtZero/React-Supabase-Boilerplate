import { getCurrentUser } from '@helpers/auth';
import { reportError } from '@helpers/posthog';

export const checkDashboardAccess = async (setUser, posthog) => {
    try {
        const user = await getCurrentUser();

        if (user) {
            setUser(user);
            return true;
        } else {
            return false;
        }
    } catch (error) {
        reportError({
            error,
            source: 'dashboard.checkDashboardAccess',
            posthog,
        });
        return false;
    }
};
