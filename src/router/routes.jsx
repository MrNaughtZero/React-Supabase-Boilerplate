import { BrowserRouter, Routes } from 'react-router-dom';
import { authRoutes } from './auth';
import { dashboardRoutes } from './dashboard';
import { adminRoutes } from './admin';

export default function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                {authRoutes()}
                {dashboardRoutes()}
                {adminRoutes()}
            </Routes>
        </BrowserRouter>
    );
}
