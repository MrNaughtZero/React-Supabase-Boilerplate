import { serve } from 'https://deno.land/std/http/server.ts';
import { createAdminFunctionWrapper } from '../../_shared/admin-wrapper.js';

async function adminUsersHandler(req, supabase, corsHeaders) {
    const { data: profiles, error: profilesError } = await supabase
        .from('profiles')
        .select('id, first_name, last_name, role')
        .order('created_at', { ascending: false });

    if (profilesError) {
        return Response.json(
            { error: 'Failed to fetch users.', details: profilesError.message },
            {
                status: 500,
                headers: corsHeaders,
            }
        );
    }

    const { data: authUsers, error: authUsersError } = await supabase.auth.admin.listUsers();

    if (authUsersError) {
        return Response.json(
            { error: 'Failed to fetch auth data.', details: authUsersError.message },
            {
                status: 500,
                headers: corsHeaders,
            }
        );
    }

    const formattedUsers = profiles.map((profile) => {
        const authUser = authUsers.users.find((authUser) => authUser.id === profile.id);
        return {
            id: profile.id,
            first_name: profile.first_name,
            last_name: profile.last_name,
            role: profile.role,
            email: authUser ? authUser.email : null,
            signup_date: authUser ? authUser.created_at : null,
        };
    });

    return {
        users: formattedUsers,
    };
}

serve(createAdminFunctionWrapper(adminUsersHandler, ['GET']));
