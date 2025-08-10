import { serve } from 'https://deno.land/std/http/server.ts';
import { createAdminFunctionWrapper } from '../../_shared/admin-wrapper.js';
import userEditSchema from '../../_shared/schemas/admin/user-edit-schema.js';

async function adminUpdateUserHandler(req, supabase, corsHeaders) {
    const { userId, first_name, last_name, email, role } = await req.json();

    if (!userId) {
        return Response.json(
            { error: 'User ID is required.' },
            {
                status: 400,
                headers: corsHeaders,
            }
        );
    }

    const { error: validationError } = userEditSchema.safeParse({
        first_name,
        last_name,
        email,
        role,
    });

    if (validationError) {
        return Response.json(
            {
                error: 'Invalid user data.',
                details: validationError.errors.map((err) => `${err.path.join('.')}: ${err.message}`).join(', '),
            },
            {
                status: 400,
                headers: corsHeaders,
            }
        );
    }

    const { data: currentUser, error: getCurrentUserError } = await supabase
        .from('profiles')
        .select('first_name, last_name, role')
        .eq('id', userId)
        .single();

    if (getCurrentUserError || !currentUser) {
        return Response.json(
            { error: 'User not found.' },
            {
                status: 404,
                headers: corsHeaders,
            }
        );
    }

    const { data: authUser, error: getAuthUserError } = await supabase.auth.admin.getUserById(userId);

    if (getAuthUserError || !authUser.user) {
        return Response.json(
            { error: 'Auth user not found.' },
            {
                status: 404,
                headers: corsHeaders,
            }
        );
    }

    const currentEmail = authUser.user.email;

    const profileUpdates = {};
    let hasProfileChanges = false;

    if (first_name !== currentUser.first_name) {
        profileUpdates.first_name = first_name;
        hasProfileChanges = true;
    }

    if (last_name !== currentUser.last_name) {
        profileUpdates.last_name = last_name;
        hasProfileChanges = true;
    }

    if (role !== currentUser.role) {
        profileUpdates.role = role;
        hasProfileChanges = true;
    }

    const emailChanged = email !== currentEmail;

    if (hasProfileChanges) {
        const { error: updateProfileError } = await supabase.from('profiles').update(profileUpdates).eq('id', userId);

        if (updateProfileError) {
            return Response.json(
                { error: 'Failed to update user profile.', details: updateProfileError.message },
                {
                    status: 500,
                    headers: corsHeaders,
                }
            );
        }
    }

    if (emailChanged) {
        const { error: updateEmailError } = await supabase.auth.admin.updateUserById(userId, {
            email: email,
        });

        if (updateEmailError) {
            return Response.json(
                { error: 'Failed to update user email.', details: updateEmailError.message },
                {
                    status: 500,
                    headers: corsHeaders,
                }
            );
        }
    }

    return {
        message: 'User updated successfully.',
        updated: {
            profile: hasProfileChanges ? profileUpdates : null,
            email: emailChanged ? { from: currentEmail, to: email } : null,
        },
    };
}

serve(createAdminFunctionWrapper(adminUpdateUserHandler, ['POST']));
