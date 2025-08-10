export function createMockSupabase() {
    return {
        auth: {
            admin: {
                createUser: async (data) => ({
                    data: { user: { id: 'test-user-id', email: data.email } },
                    error: null,
                }),
                deleteUser: async () => ({ error: null }),
                listUsers: async () => ({
                    data: { users: [{ id: 'test-user-id', email: 'test@example.com', created_at: '2024-01-01' }] },
                    error: null,
                }),
                getUserById: async (id) => ({ data: { user: { id, email: 'test@example.com' } }, error: null }),
                updateUserById: async () => ({ error: null }),
            },
            resend: async () => ({ error: null }),
            getUser: async () => ({ data: { user: { id: 'admin-user-id' } }, error: null }),
        },
        from: () => ({
            insert: async () => ({ error: null }),
            select: () => ({
                order: () => ({
                    data: [{ id: 'test-user-id', first_name: 'Test', last_name: 'User', role: 'user' }],
                    error: null,
                }),
                eq: () => ({
                    single: async () => ({
                        data: { first_name: 'Test', last_name: 'User', role: 'user' },
                        error: null,
                    }),
                }),
            }),
            update: () => ({
                eq: () => ({ error: null }),
            }),
        }),
    };
}

export function createMockRequest(method = 'POST', body = {}, headers = {}) {
    return {
        method,
        json: async () => body,
        headers: new Map(Object.entries(headers)),
    };
}
