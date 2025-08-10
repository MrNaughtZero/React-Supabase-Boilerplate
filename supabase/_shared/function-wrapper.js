import { createClient } from 'https://esm.sh/@supabase/supabase-js';
import { corsHeaders } from './headers.js';

const supabase = createClient(
    // eslint-disable-next-line no-undef
    Deno.env.get('VITE_SUPABASE_URL'),
    // eslint-disable-next-line no-undef
    Deno.env.get('VITE_SUPABASE_SERVICE_KEY')
);

export function createFunctionWrapper(handler, allowedMethods = ['POST']) {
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

export { supabase };
