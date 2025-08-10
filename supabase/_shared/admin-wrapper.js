import { createClient } from 'https://esm.sh/@supabase/supabase-js';
import { corsHeaders } from './headers.js';

const supabase = createClient(
    // eslint-disable-next-line no-undef
    Deno.env.get('VITE_SUPABASE_URL'),
    // eslint-disable-next-line no-undef
    Deno.env.get('VITE_SUPABASE_SERVICE_KEY')
);

async function validateAdminAuth(req, supabase, corsHeaders) {
    const authHeader = req.headers.get('authorization');
    if (!authHeader) {
        return Response.json(
            { error: 'No authorization header provided.' },
            {
                status: 401,
                headers: corsHeaders,
            }
        );
    }

    const token = authHeader.replace('Bearer ', '');

    const {
        data: { user },
        error: authError,
    } = await supabase.auth.getUser(token);

    if (authError || !user) {
        return Response.json(
            { error: 'Invalid or expired token.' },
            {
                status: 401,
                headers: corsHeaders,
            }
        );
    }

    const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single();

    if (profileError || !profile) {
        return Response.json(
            { error: 'User profile not found.' },
            {
                status: 404,
                headers: corsHeaders,
            }
        );
    }

    if (profile.role !== 'admin') {
        return Response.json(
            { error: 'Access denied. Admin privileges required.' },
            {
                status: 403,
                headers: corsHeaders,
            }
        );
    }

    return { user, profile };
}

export function createAdminFunctionWrapper(handler, allowedMethods = ['POST']) {
    return async (req) => {
        try {
            if (req.method === 'OPTIONS') {
                return new Response('ok', { headers: corsHeaders });
            }

            if (!allowedMethods.includes(req.method)) {
                return Response.json(
                    {
                        error: `Method ${req.method} not allowed. Allowed methods: ${allowedMethods.join(', ')}`,
                    },
                    {
                        status: 405,
                        headers: corsHeaders,
                    }
                );
            }

            const authResult = await validateAdminAuth(req, supabase, corsHeaders);

            if (authResult instanceof Response) {
                return authResult;
            }

            const result = await handler(req, supabase, corsHeaders);

            if (result instanceof Response) {
                return result;
            }

            return Response.json(result, {
                status: 200,
                headers: corsHeaders,
            });
        } catch (err) {
            return Response.json(
                { error: 'Unexpected error occurred.', details: err.message },
                {
                    status: 500,
                    headers: corsHeaders,
                }
            );
        }
    };
}

export function createAdminFunctionWrapperWithAuth(handler, allowedMethods = ['POST']) {
    return async (req) => {
        try {
            if (req.method === 'OPTIONS') {
                return new Response('ok', { headers: corsHeaders });
            }

            if (!allowedMethods.includes(req.method)) {
                return Response.json(
                    {
                        error: `Method ${req.method} not allowed. Allowed methods: ${allowedMethods.join(', ')}`,
                    },
                    {
                        status: 405,
                        headers: corsHeaders,
                    }
                );
            }

            const authResult = await validateAdminAuth(req, supabase, corsHeaders);

            if (authResult instanceof Response) {
                return authResult;
            }

            const { user, profile } = authResult;

            const result = await handler(req, supabase, corsHeaders, user, profile);

            if (result instanceof Response) {
                return result;
            }

            return Response.json(result, {
                status: 200,
                headers: corsHeaders,
            });
        } catch (err) {
            return Response.json(
                { error: 'Unexpected error occurred.', details: err.message },
                {
                    status: 500,
                    headers: corsHeaders,
                }
            );
        }
    };
}

export { supabase };
