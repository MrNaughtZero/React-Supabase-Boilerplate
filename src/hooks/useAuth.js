import { useCallback } from 'react';
import { authAtom, userAtom } from '@atoms';
import { getCurrentUser } from '@helpers/auth';
import { reportError } from '@helpers/posthog';
import { useAtom } from 'jotai';
import { useSetAtom } from 'jotai';
import { usePostHog } from 'posthog-js/react';

export const useAuth = () => {
    const [auth, setAuth] = useAtom(authAtom);
    const setUser = useSetAtom(userAtom);
    const posthog = usePostHog();

    const checkAuthentication = useCallback(async () => {
        if (auth.hasCheckedAuth && auth.isAuthenticated) {
            return auth.isAuthenticated;
        }

        if (!auth.hasCheckedAuth) {
            setAuth((prev) => ({
                ...prev,
                isLoading: true,
                showLoader: true,
            }));
        }

        try {
            const user = await getCurrentUser();

            if (user) {
                setUser(user);
                setTimeout(() => {
                    setAuth({
                        isAuthenticated: true,
                        isLoading: false,
                        showLoader: false,
                        hasCheckedAuth: true,
                    });
                }, 1000);
                return true;
            } else {
                setTimeout(() => {
                    setAuth({
                        isAuthenticated: false,
                        isLoading: false,
                        showLoader: false,
                        hasCheckedAuth: true,
                    });
                }, 1000);
                return false;
            }
        } catch (error) {
            reportError({
                error,
                source: 'useAuth.checkAuthentication',
                posthog,
            });
            setTimeout(() => {
                setAuth({
                    isAuthenticated: false,
                    isLoading: false,
                    showLoader: false,
                    hasCheckedAuth: true,
                });
            }, 1000);
            return false;
        }
    }, [auth.hasCheckedAuth, auth.isAuthenticated, setUser, setAuth, posthog]);

    const startAuthCheck = () => {
        setAuth((prev) => ({
            ...prev,
            isLoading: true,
            showLoader: true,
        }));
    };

    const completeAuthCheck = (isAuthenticated) => {
        setAuth({
            isAuthenticated,
            isLoading: false,
            showLoader: false,
            hasCheckedAuth: true,
        });
    };

    return {
        ...auth,
        checkAuthentication,
        startAuthCheck,
        completeAuthCheck,
    };
};
