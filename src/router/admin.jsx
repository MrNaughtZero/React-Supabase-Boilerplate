import { Navigate, Route } from 'react-router-dom';
import AdminGuard from '@components/guards/admin-guard';
import { DashboardWrapper } from '@components/wrappers/dashboard';
import DashboardLayout from '@layouts/dashboard';
import AdminUsers from '@pages/admin/users/components';

export const adminRoutes = () => {
    return (
        <>
            <Route
                path='/admin/users'
                element={
                    <AdminGuard>
                        <DashboardWrapper>
                            <DashboardLayout title='User Management'>
                                <AdminUsers />
                            </DashboardLayout>
                        </DashboardWrapper>
                    </AdminGuard>
                }
            />

            <Route path='/admin/*' element={<Navigate to='/admin/users' replace />} />
        </>
    );
};
