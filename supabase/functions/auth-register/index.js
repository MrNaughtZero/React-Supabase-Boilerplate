import { serve } from 'https://deno.land/std/http/server.ts';
import { createFunctionWrapper } from '../../_shared/function-wrapper.js';
import registerSchema from '../../_shared/schemas/auth/register-schema.js';

async function authRegisterHandler(req, supabase, corsHeaders) {
    const { firstName, lastName, email, password, confirmPassword, agreeToTerms } = await req.json();

    const { error: validationError } = registerSchema.safeParse({
        firstName,
        lastName,
        email,
        password,
        confirmPassword,
        agreeToTerms,
    });

    if (validationError) {
        return Response.json(
            {
                error: 'Invalid registration data.',
                details: 'Please check the fields and try again.',
            },
            {
                status: 400,
                headers: corsHeaders,
            }
        );
    }

    const { data: authData, error: signUpError } = await supabase.auth.admin.createUser({
        email,
        password,
        email_confirm: false,
    });

    if (signUpError) {
        if (signUpError.code == 'user_already_exists') {
            signUpError.message = 'This email is already in use. Please try a different email or login.';
        }
        return Response.json(
            { error: 'Account creation failed.', details: signUpError.message },
            {
                status: 400,
                headers: corsHeaders,
            }
        );
    }

    const user = authData.user;

    const { error: profileError } = await supabase.from('profiles').insert({
        id: user.id,
        first_name: firstName,
        last_name: lastName,
        role: 'user',
    });

    if (profileError) {
        await supabase.auth.admin.deleteUser(user.id);

        return Response.json(
            {
                error: 'Account creation failed.',
                details: 'Something went wrong. Please refresh the page and try again.',
            },
            {
                status: 500,
                headers: corsHeaders,
            }
        );
    }

    try {
        await supabase.auth.resend({
            type: 'signup',
            email: user.email,
        });
    } catch {
        await supabase.auth.admin.deleteUser(user.id);

        return Response.json(
            {
                error: 'Account creation failed.',
                details: 'Something went wrong. Please refresh the page and try again.',
            },
            {
                status: 400,
                headers: corsHeaders,
            }
        );
    }

    return {
        message: {
            title: 'Registration successful',
            description: 'Please check your email for verification.',
        },
    };
}

serve(createFunctionWrapper(authRegisterHandler, ['POST']));
