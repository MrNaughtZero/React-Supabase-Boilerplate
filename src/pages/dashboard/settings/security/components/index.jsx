import { hasDataChangedAtom, refreshUserDataAtom } from '@atoms';
import { Button } from '@components/buttons';
import { Card } from '@components/card';
import { FieldGroup } from '@components/forms/field-group';
import { Form } from '@components/forms/form';
import { Input } from '@components/inputs/input';
import { securitySettingsSchema } from '@schemas';
import { useAtom, useSetAtom } from 'jotai';
import { usePostHog } from 'posthog-js/react';
import { handleSubmit } from '../handlers';

const SecuritySettingsPage = () => {
    const [hasDataChanged, setHasDataChanged] = useAtom(hasDataChangedAtom);
    const setRefreshUserData = useSetAtom(refreshUserDataAtom);
    const posthog = usePostHog();

    return (
        <>
            <Card title='Security Settings'>
                <Form
                    schema={securitySettingsSchema}
                    defaultValues={{
                        currentPassword: '',
                        newPassword: '',
                        confirmPassword: '',
                    }}
                    onSubmit={(data, methods) => {
                        handleSubmit(data, setHasDataChanged, methods.reset, posthog, setRefreshUserData);
                    }}
                    realTime={true}
                >
                    {(methods) => {
                        const formValues = methods.watch();
                        const hasFormChanges =
                            formValues.currentPassword !== '' ||
                            formValues.newPassword !== '' ||
                            formValues.confirmPassword !== '';

                        if (hasFormChanges !== hasDataChanged) {
                            requestAnimationFrame(() => {
                                setHasDataChanged(hasFormChanges);
                            });
                        }

                        return (
                            <>
                                <FieldGroup>
                                    <Input
                                        label='Current Password'
                                        id='currentPassword'
                                        type='password'
                                        placeholder='Enter your current password'
                                        registration={methods.register('currentPassword')}
                                        error={methods.formState.errors.currentPassword}
                                    />
                                </FieldGroup>

                                <div className='form-group-inline'>
                                    <div className='form-group-inline__item'>
                                        <Input
                                            label='New Password'
                                            id='newPassword'
                                            type='password'
                                            placeholder='Enter your new password'
                                            registration={methods.register('newPassword')}
                                            error={methods.formState.errors.newPassword}
                                        />
                                    </div>
                                    <div className='form-group-inline__item'>
                                        <Input
                                            label='Confirm Password'
                                            id='confirmPassword'
                                            type='password'
                                            placeholder='Confirm your new password'
                                            registration={methods.register('confirmPassword')}
                                            error={methods.formState.errors.confirmPassword}
                                        />
                                    </div>
                                </div>

                                {hasDataChanged && (
                                    <div className='form-actions'>
                                        <Button type='submit' label='Save Changes' />
                                    </div>
                                )}
                            </>
                        );
                    }}
                </Form>
            </Card>
        </>
    );
};

export default SecuritySettingsPage;
