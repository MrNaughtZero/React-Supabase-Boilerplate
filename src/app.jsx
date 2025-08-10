import { ErrorBoundary } from 'react-error-boundary';
import { ToastContainer } from 'react-toastify';
import { ErrorBoundary as CustomErrorBoundary } from './components/boundaries';
import AuthProvider from './components/providers/auth-provider';
import AppRoutes from './router/routes.jsx';
import './styles/styles.scss';

export default function App() {
    return (
        <ErrorBoundary FallbackComponent={CustomErrorBoundary}>
            <AuthProvider>
                <AppRoutes />
                <ToastContainer newestOnTop={true} />
            </AuthProvider>
        </ErrorBoundary>
    );
}
