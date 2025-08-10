import { hasDataChangedAtom, refreshUserDataAtom, userAtom } from '@atoms';
import { Alert } from '@components/alerts';
import { Button } from '@components/buttons';
import { Card } from '@components/card';
import { FieldGroup } from '@components/forms/field-group';
import { Form } from '@components/forms/form';
import { Input } from '@components/inputs/input';
import { generalSettingsSchema } from '@schemas';
import { useAtom, useSetAtom } from 'jotai';
import { usePostHog } from 'posthog-js/react';
import { handleCancelEmailChange, handleResendEmailChange, handleSubmit } from '../handlers';

const GeneralSettingsPage = () => {
    const [user, setUser] = useAtom(userAtom);
    const [hasDataChanged, setHasDataChanged] = useAtom(hasDataChangedAtom);
    const setRefreshUserData = useSetAtom(refreshUserDataAtom);
    const posthog = usePostHog();

    const handleCancelClick = () => {
        handleCancelEmailChange(user, setUser, posthog, setRefreshUserData);
    };

    const handleResendClick = () => {
        handleResendEmailChange(user, setUser, posthog, setRefreshUserData);
    };

    return (
        <>
            <Card title='General Settings'>
                <Form
                    schema={generalSettingsSchema}
                    defaultValues={{
                        firstName: user.profile.firstName || '',
                        lastName: user.profile.lastName || '',
                        email: user.profile.email.current || '',
                    }}
                    onSubmit={(data, methods) => {
                        handleSubmit(data, setHasDataChanged, user, setUser, posthog, setRefreshUserData, methods);
                    }}
                    realTime={true}
                >
                    {(methods) => {
                        const formValues = methods.watch();
                        const hasFormChanges =
                            formValues.firstName !== (user.profile.firstName || '') ||
                            formValues.lastName !== (user.profile.lastName || '') ||
                            formValues.email !== (user.profile.email.current || '');

                        if (hasFormChanges !== hasDataChanged) {
                            requestAnimationFrame(() => {
                                setHasDataChanged(hasFormChanges);
                            });
                        }

                        return (
                            <>
                                <FieldGroup inline>
                                    <Input
                                        label='First Name'
                                        id='firstName'
                                        type='text'
                                        placeholder='Enter your first name'
                                        registration={methods.register('firstName')}
                                        error={methods.formState.errors.firstName}
                                    />
                                    <Input
                                        label='Last Name'
                                        id='lastName'
                                        type='text'
                                        placeholder='Enter your last name'
                                        registration={methods.register('lastName')}
                                        error={methods.formState.errors.lastName}
                                    />
                                </FieldGroup>

                                <FieldGroup>
                                    <Input
                                        label='Email'
                                        id='email'
                                        type='email'
                                        placeholder='Enter your email'
                                        registration={methods.register('email')}
                                        error={methods.formState.errors.email}
                                        disabled={user.profile.email.newEmail}
                                    />
                                </FieldGroup>

                                {user.profile.email.newEmail && (
                                    <Alert
                                        type='info'
                                        title='Email change pending'
                                        message={`You recently requested to change your email to ${user.profile.email.newEmail}. Please check your email for a verification link.`}
                                        buttons={[
                                            {
                                                label: 'Cancel',
                                                onClick: handleCancelClick,
                                            },
                                            ...(user.profile.email.canResendOtp
                                                ? [
                                                      {
                                                          label: 'Resend',
                                                          onClick: handleResendClick,
                                                      },
                                                  ]
                                                : []),
                                        ]}
                                    />
                                )}

                                {hasDataChanged && (
                                    <div className='form-actions'>
                                        <Button type='submit' label='Save Changes' isForm />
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

export default GeneralSettingsPage;
