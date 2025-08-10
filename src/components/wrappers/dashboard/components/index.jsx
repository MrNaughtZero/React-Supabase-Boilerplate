import { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { Loader } from '@components/loader';
import { useAuth } from '@hooks/useAuth';

export default function DashboardWrapper({ children }) {
    const { isAuthenticated, isLoading, showLoader } = useAuth();
    const isRecovery = sessionStorage.getItem('isRecovery') === 'true';
    const hasEmailLinkExpiredWarning =
        window.location.hash.includes('error_code=otp_expired') ||
        window.location.hash.includes('Email+link+is+invalid+or+has+expired');

    useEffect(() => {
        if (hasEmailLinkExpiredWarning) {
            sessionStorage.setItem('isEmailLinkExpired', 'true');
        }
    }, []);

    if (showLoader) {
        return <Loader />;
    }

    if (isLoading) {
        return <Loader />;
    }

    if (!isAuthenticated) {
        return <Navigate to='/auth/login' emailLinkExpired={hasEmailLinkExpiredWarning} replace />;
    }

    if (isRecovery) {
        return <Navigate to='/auth/set/password' replace />;
    }

    return <div className='full-dimensions'>{children}</div>;
}
