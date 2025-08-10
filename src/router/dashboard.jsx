import { Navigate, Route } from 'react-router-dom';
import { DashboardWrapper } from '@components/wrappers/dashboard';
import DashboardLayout from '@layouts/dashboard';
import SettingsLayout from '@layouts/settings';
import NotFoundPage from '@pages/dashboard/404';
import DashboardHome from '@pages/dashboard/home';
import GeneralSettingsPage from '@pages/dashboard/settings/general';
import SecuritySettingsPage from '@pages/dashboard/settings/security';

export const dashboardRoutes = () => {
    return (
        <>
            <Route
                path='/'
                element={
                    <DashboardWrapper>
                        <DashboardLayout title='Home' breadcrumbItems={[{ name: 'Home', path: '/' }]}>
                            <DashboardHome />
                        </DashboardLayout>
                    </DashboardWrapper>
                }
            />

            <Route
                path='/settings/general'
                element={
                    <DashboardWrapper>
                        <SettingsLayout
                            title='Settings - General'
                            breadcrumbItems={[
                                { name: 'Home', path: '/' },
                                { name: 'Settings', path: '/settings' },
                                { name: 'General', path: '/settings/general' },
                            ]}
                        >
                            <GeneralSettingsPage />
                        </SettingsLayout>
                    </DashboardWrapper>
                }
            />

            <Route
                path='/settings/security'
                element={
                    <DashboardWrapper>
                        <SettingsLayout
                            title='Settings - Security'
                            breadcrumbItems={[
                                { name: 'Home', path: '/' },
                                { name: 'Settings', path: '/settings' },
                                { name: 'Security', path: '/settings/security' },
                            ]}
                        >
                            <SecuritySettingsPage />
                        </SettingsLayout>
                    </DashboardWrapper>
                }
            />

            <Route path='/settings/*' element={<Navigate to='/settings/general' replace />} />

            <Route
                path='*'
                element={
                    <DashboardWrapper>
                        <DashboardLayout
                            title='Page Not Found'
                            breadcrumbItems={[
                                { name: 'Home', path: '/' },
                                { name: 'Page Not Found', path: '' },
                            ]}
                        >
                            <NotFoundPage />
                        </DashboardLayout>
                    </DashboardWrapper>
                }
            />
        </>
    );
};
