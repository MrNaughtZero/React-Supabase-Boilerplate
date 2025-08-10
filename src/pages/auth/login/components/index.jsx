import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authAtom, newUserOtpSentAtom, userAtom } from '@atoms';
import { Button } from '@components/buttons';
import { FieldGroup } from '@components/forms/field-group';
import { Form } from '@components/forms/form';
import { Input } from '@components/inputs/input';
import { loginSchema } from '@schemas';
import { useAtom, useSetAtom } from 'jotai';
import { usePostHog } from 'posthog-js/react';
import { handleSubmit } from '../handlers';
import '../styles/index.scss';

export default function LoginPage() {
    const posthog = usePostHog();
    const navigate = useNavigate();
    const setUser = useSetAtom(userAtom);
    const setAuth = useSetAtom(authAtom);
    const [newUserOtpSent, setNewUserOtpSent] = useAtom(newUserOtpSentAtom);

    useEffect(() => {
        return () => {
            setNewUserOtpSent(false);
        };
    }, []);

    return (
        <>
            <h1>Welcome back!</h1>
            <p>Please sign in below to continue into your Dashboard.</p>

            <Form schema={loginSchema} onSubmit={(data) => handleSubmit(data, posthog, navigate, setUser, setAuth)}>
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

                        <FieldGroup>
                            <Input
                                label='Password'
                                id='password'
                                type='password'
                                placeholder='Enter your password'
                                registration={methods.register('password')}
                                error={methods.formState.errors.password}
                            />
                            <Link className='forgot-password' to='/auth/forgot/password'>
                                Forgot password?
                            </Link>
                        </FieldGroup>

                        <Button type='submit' fullWidth label='Login' isForm />
                    </>
                )}
            </Form>

            {newUserOtpSent && (
                <div className='resend-email-otp'>
                    <p>
                        Not received a verification email? <br />
                        Login again and we&apos;ll send you a new one.
                    </p>
                </div>
            )}
        </>
    );
}
