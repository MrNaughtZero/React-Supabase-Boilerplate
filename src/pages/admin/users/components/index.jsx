import { useEffect, useState } from 'react';
import { TableSkeleton } from '@components/loader';
import { Title } from '@components/title';
import { usePostHog } from 'posthog-js/react';
import { fetchAllUsers } from '../helpers';
import UserTable from './user-table';

const AdminUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const posthog = usePostHog();

    const fetchUsers = async () => {
        setLoading(true);
        const users = await fetchAllUsers(posthog);
        setUsers(users);
        setLoading(false);
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleUserUpdate = () => {
        fetchUsers();
    };

    return (
        <div>
            <Title>Users</Title>
            {loading ? <TableSkeleton /> : <UserTable users={users} onUserUpdate={handleUserUpdate} />}
        </div>
    );
};

export default AdminUsers;
