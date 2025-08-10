import { Navigate, Route } from 'react-router-dom';
import { AuthWrapper } from '@components/wrappers/auth';
import AuthLayout from '@layouts/auth';
import ForgotPasswordPage from '@pages/auth/forgot-password';
import LoginPage from '@pages/auth/login';
import RegisterPage from '@pages/auth/register';
import SetPasswordPage from '@pages/auth/set-password';

export const authRoutes = () => {
    return (
        <>
            <Route
                path='/auth/login'
                element={
                    <AuthWrapper>
                        <AuthLayout title='Login'>
                            <LoginPage />
                        </AuthLayout>
                    </AuthWrapper>
                }
            />
            <Route
                path='/auth/forgot/password'
                element={
                    <AuthWrapper>
                        <AuthLayout title='Forgot Password'>
                            <ForgotPasswordPage />
                        </AuthLayout>
                    </AuthWrapper>
                }
            />
            <Route
                path='/auth/set/password'
                element={
                    <AuthWrapper>
                        <AuthLayout
                            title='Set Password'
                            signupText='Back to'
                            signupLinkText='Login'
                            signupLink='auth/login'
                        >
                            <SetPasswordPage />
                        </AuthLayout>
                    </AuthWrapper>
                }
            />
            <Route
                path='/auth/register'
                element={
                    <AuthWrapper>
                        <AuthLayout
                            title='Register'
                            signupText='Already have an account?'
                            signupLink='auth/login'
                            signupLinkText='Sign in'
                        >
                            <RegisterPage />
                        </AuthLayout>
                    </AuthWrapper>
                }
            />
            <Route path='/auth/*' element={<Navigate to='/auth/login' />} />
        </>
    );
};
