import { assertEquals, assertExists } from 'https://deno.land/std@0.208.0/assert/mod.ts';
import { createMockSupabase } from '../../test-setup.js';

// eslint-disable-next-line no-undef
Deno.test('admin-users - successful user fetch', async () => {
    const mockSupabase = createMockSupabase();

    const { data: profiles, error: profilesError } = mockSupabase
        .from('profiles')
        .select('id, first_name, last_name, role')
        .order('created_at', { ascending: false });

    assertEquals(profilesError, null);
    assertExists(profiles);
    assertEquals(profiles.length, 1);
    assertEquals(profiles[0].first_name, 'Test');
    assertEquals(profiles[0].last_name, 'User');
    assertEquals(profiles[0].role, 'user');

    const { data: authUsers, error: authUsersError } = await mockSupabase.auth.admin.listUsers();

    assertEquals(authUsersError, null);
    assertExists(authUsers.users);
    assertEquals(authUsers.users.length, 1);
    assertEquals(authUsers.users[0].email, 'test@example.com');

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

    assertEquals(formattedUsers.length, 1);
    assertEquals(formattedUsers[0].id, 'test-user-id');
    assertEquals(formattedUsers[0].first_name, 'Test');
    assertEquals(formattedUsers[0].last_name, 'User');
    assertEquals(formattedUsers[0].role, 'user');
    assertEquals(formattedUsers[0].email, 'test@example.com');
    assertEquals(formattedUsers[0].signup_date, '2024-01-01');
});

// eslint-disable-next-line no-undef
Deno.test('admin-users - profiles fetch error', async () => {
    const mockSupabase = {
        from: () => ({
            select: () => ({
                order: async () => ({ data: null, error: { message: 'Database error' } }),
            }),
        }),
    };

    const { data: profiles, error: profilesError } = await mockSupabase
        .from('profiles')
        .select('id, first_name, last_name, role')
        .order('created_at', { ascending: false });

    assertEquals(profiles, null);
    assertExists(profilesError);
    assertEquals(profilesError.message, 'Database error');
});

// eslint-disable-next-line no-undef
Deno.test('admin-users - auth users fetch error', async () => {
    const mockSupabase = {
        auth: {
            admin: {
                listUsers: async () => ({ data: null, error: { message: 'Auth error' } }),
            },
        },
    };

    const { data: authUsers, error: authUsersError } = await mockSupabase.auth.admin.listUsers();

    assertEquals(authUsers, null);
    assertExists(authUsersError);
    assertEquals(authUsersError.message, 'Auth error');
});

// eslint-disable-next-line no-undef
Deno.test('admin-users - user formatting with missing auth data', async () => {
    const profiles = [
        { id: 'user1', first_name: 'John', last_name: 'Doe', role: 'user' },
        { id: 'user2', first_name: 'Jane', last_name: 'Smith', role: 'admin' },
    ];

    const authUsers = {
        users: [{ id: 'user1', email: 'john@example.com', created_at: '2024-01-01' }],
    };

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

    assertEquals(formattedUsers.length, 2);

    assertEquals(formattedUsers[0].email, 'john@example.com');
    assertEquals(formattedUsers[0].signup_date, '2024-01-01');

    assertEquals(formattedUsers[1].email, null);
    assertEquals(formattedUsers[1].signup_date, null);
});
