import { forwardRef, useImperativeHandle, useRef } from 'react';
import { hasDataChangedAtom } from '@atoms';
import { FieldGroup } from '@components/forms/field-group';
import { Form } from '@components/forms/form';
import { Input } from '@components/inputs/input';
import { SelectField } from '@components/inputs/select';
import { userEditSchema } from '@schemas';
import { useAtom } from 'jotai';
import '../styles/user-edit-form.scss';

const UserEditForm = forwardRef(({ user, onSubmit }, ref) => {
    const methodsRef = useRef();
    const [hasDataChanged, setHasDataChanged] = useAtom(hasDataChangedAtom);

    const handleFormSubmit = async (data) => {
        if (onSubmit) {
            return await onSubmit(data);
        }
    };

    useImperativeHandle(ref, () => ({
        submit: async () => {
            if (methodsRef.current) {
                return await methodsRef.current.handleSubmit(handleFormSubmit)();
            }
        },
    }));

    if (!user) return null;

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';

        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const roleOptions = [
        { value: 'user', label: 'User' },
        { value: 'admin', label: 'Admin' },
    ];

    return (
        <Form
            schema={userEditSchema}
            defaultValues={{
                first_name: user.first_name || '',
                last_name: user.last_name || '',
                email: user.email || '',
                role: user.role || 'user',
            }}
            onSubmit={handleFormSubmit}
            realTime={true}
        >
            {(methods) => {
                methodsRef.current = methods;

                const formValues = methods.watch();
                const hasFormChanges =
                    formValues.first_name !== (user.first_name || '') ||
                    formValues.last_name !== (user.last_name || '') ||
                    formValues.email !== (user.email || '') ||
                    formValues.role !== (user.role || 'user');

                if (hasFormChanges !== hasDataChanged) {
                    requestAnimationFrame(() => {
                        setHasDataChanged(hasFormChanges);
                    });
                }
                return (
                    <div className='user-details'>
                        <div className='user-details__info'>
                            <FieldGroup inline>
                                <Input
                                    label='First Name'
                                    id='first_name'
                                    type='text'
                                    placeholder='Enter first name'
                                    registration={methods.register('first_name')}
                                    error={methods.formState.errors.first_name}
                                />
                                <Input
                                    label='Last Name'
                                    id='last_name'
                                    type='text'
                                    placeholder='Enter last name'
                                    registration={methods.register('last_name')}
                                    error={methods.formState.errors.last_name}
                                />
                            </FieldGroup>

                            <FieldGroup>
                                <Input
                                    label='Email'
                                    id='email'
                                    type='email'
                                    placeholder='Enter email address'
                                    registration={methods.register('email')}
                                    error={methods.formState.errors.email}
                                />
                            </FieldGroup>

                            <FieldGroup>
                                <SelectField
                                    label='Role'
                                    id='role'
                                    name='role'
                                    options={roleOptions}
                                    placeholder='Select user role'
                                    error={methods.formState.errors.role}
                                    isClearable={false}
                                    isSearchable={false}
                                />
                            </FieldGroup>

                            <div className='user-details__divider'>
                                <span>Account Information</span>
                            </div>

                            <div className='user-details__readonly-section'>
                                <div className='user-details__row user-details__row--readonly'>
                                    <label>UUID:</label>
                                    <span className='user-details__uuid'>{user.id}</span>
                                </div>

                                <div className='user-details__row user-details__row--readonly'>
                                    <label>Signup Date:</label>
                                    <span>{formatDate(user.signup_date)}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            }}
        </Form>
    );
});

UserEditForm.displayName = 'UserEditForm';

export default UserEditForm;
