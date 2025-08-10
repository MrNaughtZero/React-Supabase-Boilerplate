import { Navigate } from 'react-router-dom';
import { userAtom } from '@atoms';
import { Loader } from '@components/loader';
import { useAuth } from '@hooks/useAuth';
import { useAtomValue } from 'jotai';

const AdminGuard = ({ children }) => {
    const { isLoading } = useAuth();
    const user = useAtomValue(userAtom);

    if (isLoading) {
        return <Loader />;
    }

    if (!user || user.profile.role !== 'admin') {
        return <Navigate to='/' replace />;
    }

    return children;
};

export default AdminGuard;
