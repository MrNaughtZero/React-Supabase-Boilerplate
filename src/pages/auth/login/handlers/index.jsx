import { showToast } from '@common/toasts';
import { reportError } from '@helpers/posthog';
import { supabase } from '@helpers/supabase-client';

export const handleSubmit = async (data, posthog, navigate, setUser, setAuth) => {
    try {
        const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
            email: data.email,
            password: data.password,
        });

        if (authError) {
            switch (authError.code) {
                case 'invalid_credentials':
                    return showToast('error', 'Login failed', 'Invalid email or password. Please try again.');
                case 'email_not_confirmed':
                    return showToast(
                        'error',
                        'Login failed',
                        'Email not confirmed. Please check your email for a confirmation link.'
                    );
                default:
                    return showToast(
                        'error',
                        'Login failed',
                        'Something went wrong. Please refresh the page and try again.'
                    );
            }
        }

        const { data: profileData, error: profileError } = await supabase
            .from('profiles')
            .select('first_name, last_name, role')
            .eq('id', authData.user.id)
            .single();

        if (profileError) {
            await supabase.auth.signOut();
            return showToast('error', 'Login failed', 'Something went wrong. Please refresh the page and try again.');
        } else {
            setUser({
                uuid: authData.user.id,
                profile: {
                    email: authData.user.email,
                    firstName: profileData.first_name,
                    lastName: profileData.last_name,
                    role: profileData.role,
                },
            });
        }

        setAuth({
            isAuthenticated: true,
            isLoading: false,
            showLoader: false,
            hasCheckedAuth: true,
        });

        showToast('success', 'Login successful', 'Welcome back!');
        navigate('/');
    } catch (err) {
        showToast('error', 'Login failed', 'Something went wrong. Please refresh the page and try again.');
        reportError({
            error: err,
            source: 'login.handlers.handleSubmit',
            posthog,
        });
    }
};
