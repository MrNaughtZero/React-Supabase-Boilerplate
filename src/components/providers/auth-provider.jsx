import { useEffect } from 'react';
import { refreshUserDataAtom } from '@atoms/ui';
import { getCurrentUser } from '@helpers/auth';
import { reportError } from '@helpers/posthog';
import { supabase } from '@helpers/supabase-client';
import { useAuth } from '@hooks/useAuth';
import { useAtomValue } from 'jotai';
import { usePostHog } from 'posthog-js/react';

export default function AuthProvider({ children }) {
    const { checkAuthentication, setUser } = useAuth();
    const refreshUserData = useAtomValue(refreshUserDataAtom);
    const posthog = usePostHog();

    useEffect(() => {
        checkAuthentication();

        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange(async (event) => {
            switch (event) {
                case 'SIGNED_OUT':
                    if (!window.location.pathname.includes('/auth/')) {
                        window.location.href = '/auth/login';
                    }
                    break;

                case 'USER_UPDATED':
                    if (!window.location.pathname.includes('/auth/set/password') && refreshUserData) {
                        try {
                            const updatedUser = await getCurrentUser();
                            if (updatedUser) {
                                setUser(updatedUser);
                            }
                        } catch (error) {
                            reportError({
                                error,
                                source: 'auth-provider.USER_UPDATED',
                                posthog,
                            });
                        }
                    }
                    break;

                case 'PASSWORD_RECOVERY':
                    sessionStorage.setItem('isRecovery', 'true');
                    break;
            }
        });

        return () => subscription.unsubscribe();
    }, [checkAuthentication, refreshUserData]);

    return children;
}
