import { useNavigate } from 'react-router-dom';
import { Button } from '@components/buttons';
import { FieldGroup } from '@components/forms/field-group';
import { Form } from '@components/forms/form';
import { Input } from '@components/inputs/input';
import { setPasswordSchema } from '@schemas';
import { usePostHog } from 'posthog-js/react';
import { handleSubmit } from '../handlers';

export default function SetPasswordPage() {
    const posthog = usePostHog();
    const navigate = useNavigate();

    return (
        <>
            <h1>Set your new password</h1>
            <p>Please enter your new password below to complete the reset process.</p>

            <Form schema={setPasswordSchema} onSubmit={(data) => handleSubmit(data, posthog, navigate)}>
                {(methods) => (
                    <>
                        <FieldGroup>
                            <Input
                                label='New Password'
                                id='password'
                                type='password'
                                placeholder='Enter your new password'
                                registration={methods.register('password')}
                                error={methods.formState.errors.password}
                            />
                        </FieldGroup>

                        <FieldGroup>
                            <Input
                                label='Confirm Password'
                                id='confirmPassword'
                                type='password'
                                placeholder='Confirm your new password'
                                registration={methods.register('confirmPassword')}
                                error={methods.formState.errors.confirmPassword}
                            />
                        </FieldGroup>

                        <Button type='submit' fullWidth label='Update Password' />
                    </>
                )}
            </Form>
        </>
    );
}
