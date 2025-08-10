import { useEffect, useMemo, useRef, useState } from 'react';
import { hasDataChangedAtom, isContentModalErrorAtom, isContentModalOpenAtom } from '@atoms';
import { ContentModal, ErrorModal } from '@components/modals';
import { DataTable } from '@components/tables';
import { createColumnHelper } from '@tanstack/react-table';
import { useAtom, useAtomValue, useSetAtom } from 'jotai';
import { usePostHog } from 'posthog-js/react';
import { handleUserUpdate } from '../handlers';
import UserEditForm from './user-edit-form';

const columnHelper = createColumnHelper();

const UserTable = ({ users = [], onUserUpdate }) => {
    const [selectedUser, setSelectedUser] = useState(null);
    const [, setIsContentModalOpen] = useAtom(isContentModalOpenAtom);
    const [isErrorModalOpen] = useAtom(isContentModalErrorAtom);
    const hasDataChanged = useAtomValue(hasDataChangedAtom);
    const setHasDataChanged = useSetAtom(hasDataChangedAtom);
    const formRef = useRef();
    const prevHasDataChanged = useRef(hasDataChanged);
    const prevIsErrorModalOpen = useRef(isErrorModalOpen);
    const posthog = usePostHog();

    useEffect(() => {
        const errorModalJustClosed = prevIsErrorModalOpen.current && !isErrorModalOpen;
        const dataWasReset = prevHasDataChanged.current && !hasDataChanged;

        if (errorModalJustClosed && dataWasReset && selectedUser) {
            setSelectedUser(null);
        }

        prevHasDataChanged.current = hasDataChanged;
        prevIsErrorModalOpen.current = isErrorModalOpen;
    }, [hasDataChanged, isErrorModalOpen, selectedUser]);

    const columns = useMemo(
        () => [
            columnHelper.accessor('first_name', {
                header: 'Name',
                cell: ({ row }) => {
                    const user = row.original;
                    return (
                        <div className='data-table__user-info'>
                            <div className='data-table__user-info-avatar'>
                                <span>
                                    {user.first_name?.[0]}
                                    {user.last_name?.[0]}
                                </span>
                            </div>
                            <div className='data-table__user-info-details'>
                                <div className='name'>
                                    {user.first_name} {user.last_name}
                                </div>
                            </div>
                        </div>
                    );
                },
            }),
            columnHelper.accessor('email', {
                header: 'Email',
                cell: ({ getValue }) => <div className='data-table__date'>{getValue()}</div>,
            }),
            columnHelper.accessor('role', {
                header: 'Role',
                cell: ({ getValue }) => {
                    const role = getValue();
                    return <span className='data-table__role-badge'>{role?.toUpperCase() || 'USER'}</span>;
                },
            }),
            columnHelper.accessor('signup_date', {
                header: 'Signup Date',
                cell: ({ getValue }) => {
                    const date = getValue();
                    if (!date) return <span className='text-sm text-gray-500'>-</span>;

                    const formattedDate = new Date(date).toLocaleDateString('en-US', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                    });

                    const formattedTime = new Date(date).toLocaleTimeString('en-US', {
                        hour: '2-digit',
                        minute: '2-digit',
                    });

                    return (
                        <div className='data-table__date'>
                            {formattedDate} {formattedTime}
                        </div>
                    );
                },
            }),
        ],
        []
    );

    const handleRowClick = (user) => {
        setSelectedUser(user);
        setIsContentModalOpen(true);
    };

    const handleModalSubmit = async () => {
        if (formRef.current) {
            return await formRef.current.submit();
        }
    };

    const handleUserSubmit = async (formData) => {
        await handleUserUpdate(formData, selectedUser, setHasDataChanged, setSelectedUser, onUserUpdate, posthog);
    };

    return (
        <>
            <DataTable data={users} columns={columns} onRowClick={handleRowClick} />
            {selectedUser && (
                <ContentModal
                    title='Edit User'
                    subHeading='Modify user information and settings'
                    onSubmit={handleModalSubmit}
                    submitButtonText='Save Changes'
                    cancelButtonText='Cancel'
                >
                    <UserEditForm ref={formRef} user={selectedUser} onSubmit={handleUserSubmit} />
                </ContentModal>
            )}
            {isErrorModalOpen && (
                <ErrorModal
                    title='Unsaved Changes'
                    message='You have unsaved changes. Are you sure you want to discard them and close?'
                />
            )}
        </>
    );
};

export default UserTable;
