import { getCurrentUser } from '@helpers/auth';
import { reportError } from '@helpers/posthog';

export const checkAuthentication = async (setUser, posthog) => {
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
            source: 'auth.getCurrentUser',
            posthog,
        });
        return false;
    }
};
