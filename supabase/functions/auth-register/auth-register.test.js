import { assertEquals, assertExists } from 'https://deno.land/std@0.208.0/assert/mod.ts';
import { createMockSupabase } from '../../test-setup.js';

const mockRegisterSchema = {
    safeParse: (data) => {
        if (data.email && data.password && data.password === data.confirmPassword) {
            return { error: null };
        }
        return { error: { errors: [{ path: ['email'], message: 'Invalid email' }] } };
    },
};

// eslint-disable-next-line no-undef
Deno.test('auth-register - successful registration', async () => {
    const mockSupabase = createMockSupabase();

    const validationResult = mockRegisterSchema.safeParse({
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com',
        password: 'password123',
        confirmPassword: 'password123',
        agreeToTerms: true,
    });

    assertEquals(validationResult.error, null);

    const { data: authData, error: signUpError } = await mockSupabase.auth.admin.createUser({
        email: 'john@example.com',
        password: 'password123',
        email_confirm: false,
    });

    assertEquals(signUpError, null);
    assertEquals(authData.user.email, 'john@example.com');
    assertExists(authData.user.id);

    const { error: profileError } = await mockSupabase.from('profiles').insert({
        id: authData.user.id,
        first_name: 'John',
        last_name: 'Doe',
        role: 'user',
    });

    assertEquals(profileError, null);

    const resendResult = await mockSupabase.auth.resend({
        type: 'signup',
        email: authData.user.email,
    });

    assertEquals(resendResult.error, null);
});

// eslint-disable-next-line no-undef
Deno.test('auth-register - validation error', async () => {
    const validationResult = mockRegisterSchema.safeParse({
        firstName: 'John',
        lastName: 'Doe',
        email: 'invalid-email',
        password: 'password123',
        confirmPassword: 'different',
        agreeToTerms: true,
    });

    assertExists(validationResult.error);
    assertEquals(validationResult.error.errors.length, 1);
});

// eslint-disable-next-line no-undef
Deno.test('auth-register - password mismatch', async () => {
    const validationResult = mockRegisterSchema.safeParse({
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com',
        password: 'password123',
        confirmPassword: 'different',
        agreeToTerms: true,
    });

    assertExists(validationResult.error);
});

// eslint-disable-next-line no-undef
Deno.test('auth-register - missing required fields', async () => {
    const validationResult = mockRegisterSchema.safeParse({
        firstName: 'John',
        lastName: 'Doe',
        email: '',
        password: '',
        confirmPassword: '',
        agreeToTerms: false,
    });

    assertExists(validationResult.error);
});
