import { useNavigate } from 'react-router-dom';
import { Button } from '@components/buttons';
import { FieldGroup } from '@components/forms/field-group';
import { Form } from '@components/forms/form';
import { Input } from '@components/inputs/input';
import { forgotPasswordSchema } from '@schemas';
import { usePostHog } from 'posthog-js/react';
import { handleSubmit } from '../handlers';

export default function ForgotPasswordPage() {
    const posthog = usePostHog();
    const navigate = useNavigate();

    return (
        <>
            <h1>Forgot your password?</h1>
            <p>
                Enter your email address associated with this account and we will send you a link to reset your
                password.
            </p>

            <Form schema={forgotPasswordSchema} onSubmit={(data) => handleSubmit(data, posthog, navigate)}>
                {(methods) => (
                    <>
                        <FieldGroup>
                            <Input
                                label='Email'
                                id='email'
                                type='email'
                                placeholder='Enter your email'
                                registration={methods.register('email')}
                                error={methods.formState.errors.email}
                            />
                        </FieldGroup>

                        <Button type='submit' fullWidth label='Reset Password' />
                    </>
                )}
            </Form>
        </>
    );
}
