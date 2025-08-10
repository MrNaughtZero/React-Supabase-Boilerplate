import { useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { showToast } from '@common/toasts';
import { Loader } from '@components/loader';
import { useAuth } from '@hooks/useAuth';

export default function AuthWrapper({ children }) {
    const { isAuthenticated, isLoading, showLoader } = useAuth();
    const location = useLocation();
    const pathname = location.pathname;
    const isRecovery = sessionStorage.getItem('isRecovery') === 'true';
    const hasOtpExpiredWarning = window.location.hash.includes('otp_expired');

    useEffect(() => {
        if (hasOtpExpiredWarning) {
            if (window.location.pathname.includes('/auth/set/password')) {
                showToast(
                    'warning',
                    'Password reset expired',
                    'Your password reset has expired. Please request a new one.'
                );
            } else {
                showToast('warning', 'OTP Expired', 'Your OTP has expired. Please request a new one.');
            }
        }
    }, [hasOtpExpiredWarning]);

    if (showLoader || isLoading) {
        return <Loader />;
    }

    if (!isAuthenticated && pathname.includes('/auth/set/password')) {
        return <Navigate to='/auth/login' replace />;
    }

    if (isRecovery) {
        return <div className='full-dimensions'>{children}</div>;
    }

    if (isRecovery && !pathname.includes('/auth/set/password')) {
        return <Navigate to='/auth/set/password' replace />;
    }

    if (isAuthenticated) {
        return <Navigate to='/' replace />;
    }

    return <div className='full-dimensions'>{children}</div>;
}
