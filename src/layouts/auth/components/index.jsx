import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Logo from '@assets/images/logo.png';
import { showToast } from '@common/toasts';
import '../styles/index.scss';

export default function AuthLayout({
    children,
    title = 'Authentication',
    signupText = "Don't have an account?",
    signupLink = 'auth/register',
    signupLinkText = 'Sign up',
    excludeFooter = false,
}) {
    const navigateLink = `/${signupLink}`;
    const isEmailLinkExpired = sessionStorage.getItem('isEmailLinkExpired') === 'true';

    useEffect(() => {
        const siteName = import.meta.env.VITE_SITE_NAME || 'Site';
        document.title = `${title} | ${siteName}`;

        if (isEmailLinkExpired) {
            showToast('warning', 'Email link expired', 'Your email link has expired. Please request a new one.');
            sessionStorage.removeItem('isEmailLinkExpired');
        }
    }, [title]);

    return (
        <div className='auth-login'>
            <div className='auth-login__header'>
                <img src={Logo} alt='logo' width={160} />
            </div>

            <div className='auth-login__content'>{children}</div>

            {!excludeFooter && (
                <div className='auth-login__signup'>
                    <p>
                        {signupText} <Link to={navigateLink}>{signupLinkText}</Link>
                    </p>
                </div>
            )}

            <div className='auth-login__footer'>SiteName © 2025 All rights reserved.</div>
        </div>
    );
}
