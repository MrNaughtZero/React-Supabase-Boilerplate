import { useEffect } from 'react';
import { isSettingsModalOpenAtom } from '@atoms';
import { showToast } from '@common/toasts';
import { Breadcrumb } from '@components/breadcrumb';
import { ErrorModal } from '@components/modals';
import { useAtomValue } from 'jotai';
import SettingsHeader from './header';
import MobileNavigation from './mobile-navigation';
import SettingsSidebar from './sidebar';
import '../styles/index.scss';

const SettingsLayout = ({ children, title = 'Settings', breadcrumbItems = [] }) => {
    const isModalOpen = useAtomValue(isSettingsModalOpenAtom);

    useEffect(() => {
        const siteName = import.meta.env.VITE_SITE_NAME || 'Site';
        document.title = `${title} | ${siteName}`;
    }, [title]);

    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search);
        const emailChanged = urlParams.get('email_changed');
        if (emailChanged) {
            showToast('success', 'Email changed', 'Your email has been changed successfully.');
            window.history.replaceState({}, '', window.location.pathname);
        }
    }, []);

    return (
        <>
            <div className='settings-layout'>
                <SettingsHeader />
                <MobileNavigation />
                <div className='settings-layout__content'>
                    <div className='settings-layout__content__left'>
                        <SettingsSidebar />
                    </div>
                    <div className='settings-layout__content__right'>
                        <Breadcrumb items={breadcrumbItems} />
                        {children}
                    </div>
                </div>
            </div>
            {isModalOpen && (
                <ErrorModal
                    title='Unsaved Changes'
                    message='You have unsaved changes. Are you sure you want to leave?'
                />
            )}
        </>
    );
};

export default SettingsLayout;
