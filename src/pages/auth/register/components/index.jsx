import { useNavigate } from 'react-router-dom';
import { newUserOtpSentAtom } from '@atoms';
import { Button } from '@components/buttons';
import { FieldGroup } from '@components/forms/field-group';
import { Form } from '@components/forms/form';
import { Checkbox } from '@components/inputs/checkbox';
import { Input } from '@components/inputs/input';
import { registerSchema } from '@schemas';
import { useSetAtom } from 'jotai';
import { usePostHog } from 'posthog-js/react';
import { handleSubmit } from '../handlers';
import '../styles/index.scss';

export default function RegisterPage() {
    const posthog = usePostHog();
    const navigate = useNavigate();
    const setNewUserOtpSent = useSetAtom(newUserOtpSentAtom);

    return (
        <>
            <h1>Get Started with DemoSite</h1>
            <p>Please enter your details below to create an account.</p>

            <Form schema={registerSchema} onSubmit={(data) => handleSubmit(data, posthog, navigate, setNewUserOtpSent)}>
                {(methods) => (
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
                        </FieldGroup>

                        <FieldGroup>
                            <Input
                                label='Confirm Password'
                                id='confirmPassword'
                                type='password'
                                placeholder='Confirm your password'
                                registration={methods.register('confirmPassword')}
                                error={methods.formState.errors.confirmPassword}
                            />
                        </FieldGroup>

                        <Checkbox
                            label={`Check here to indicate that you have read and agree to our <a target='_blank' href='${
                                import.meta.env.VITE_FRONTEND_URL
                            }/terms'>Terms of Service</a> and <a target='_blank' href='${
                                import.meta.env.VITE_FRONTEND_URL
                            }/privacy'>Privacy Policy</a>.`}
                            registration={methods.register('agreeToTerms')}
                            error={methods.formState.errors.agreeToTerms}
                        />

                        <Button type='submit' fullWidth label='Register' />
                    </>
                )}
            </Form>
        </>
    );
}
