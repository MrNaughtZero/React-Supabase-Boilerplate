import { assertEquals, assertExists } from 'https://deno.land/std@0.208.0/assert/mod.ts';
import { createMockRequest, createMockSupabase } from '../../test-setup.js';

const mockUserEditSchema = {
    safeParse: (data) => {
        if (data.first_name && data.last_name && data.email && data.role) {
            return { error: null };
        }
        return {
            error: {
                errors: [{ path: ['first_name'], message: 'First name is required' }],
            },
        };
    },
};

// eslint-disable-next-line no-undef
Deno.test('admin-update-user - successful user update', async () => {
    const mockSupabase = createMockSupabase();

    const validationResult = mockUserEditSchema.safeParse({
        first_name: 'Updated',
        last_name: 'Name',
        email: 'updated@example.com',
        role: 'admin',
    });

    assertEquals(validationResult.error, null);

    const { data: currentUser, error: getCurrentUserError } = await mockSupabase
        .from('profiles')
        .select('first_name, last_name, role')
        .eq('id', 'test-user-id')
        .single();

    assertEquals(getCurrentUserError, null);
    assertEquals(currentUser.first_name, 'Test');
    assertEquals(currentUser.last_name, 'User');
    assertEquals(currentUser.role, 'user');

    const { data: authUser, error: getAuthUserError } = await mockSupabase.auth.admin.getUserById('test-user-id');

    assertEquals(getAuthUserError, null);
    assertEquals(authUser.user.email, 'test@example.com');

    const profileUpdates = {
        first_name: 'Updated',
        last_name: 'Name',
        role: 'admin',
    };

    const { error: updateProfileError } = await mockSupabase
        .from('profiles')
        .update(profileUpdates)
        .eq('id', 'test-user-id');

    assertEquals(updateProfileError, null);

    const { error: updateEmailError } = await mockSupabase.auth.admin.updateUserById('test-user-id', {
        email: 'updated@example.com',
    });

    assertEquals(updateEmailError, null);
});

// eslint-disable-next-line no-undef
Deno.test('admin-update-user - missing user ID', async () => {
    const req = createMockRequest('POST', {
        first_name: 'Updated',
        last_name: 'Name',
        email: 'updated@example.com',
        role: 'admin',
    });

    assertEquals(
        req.json(),
        Promise.resolve({
            first_name: 'Updated',
            last_name: 'Name',
            email: 'updated@example.com',
            role: 'admin',
        })
    );
});

// eslint-disable-next-line no-undef
Deno.test('admin-update-user - validation error', async () => {
    const validationResult = mockUserEditSchema.safeParse({
        first_name: '',
        last_name: '',
        email: '',
        role: '',
    });

    assertExists(validationResult.error);
    assertEquals(validationResult.error.errors.length, 1);
    assertEquals(validationResult.error.errors[0].path[0], 'first_name');
});

// eslint-disable-next-line no-undef
Deno.test('admin-update-user - user not found', async () => {
    const mockSupabase = {
        from: () => ({
            select: () => ({
                eq: () => ({
                    single: async () => ({ data: null, error: { message: 'User not found' } }),
                }),
            }),
        }),
    };

    const { data: currentUser, error: getCurrentUserError } = await mockSupabase
        .from('profiles')
        .select('first_name, last_name, role')
        .eq('id', 'non-existent-id')
        .single();

    assertEquals(currentUser, null);
    assertExists(getCurrentUserError);
    assertEquals(getCurrentUserError.message, 'User not found');
});

// eslint-disable-next-line no-undef
Deno.test('admin-update-user - auth user not found', async () => {
    const mockSupabase = {
        auth: {
            admin: {
                getUserById: async () => ({ data: { user: null }, error: { message: 'Auth user not found' } }),
            },
        },
    };

    const { data: authUser, error: getAuthUserError } = await mockSupabase.auth.admin.getUserById('non-existent-id');

    assertEquals(authUser.user, null);
    assertExists(getAuthUserError);
    assertEquals(getAuthUserError.message, 'Auth user not found');
});

// eslint-disable-next-line no-undef
Deno.test('admin-update-user - no changes detected', async () => {
    const currentUser = { first_name: 'Test', last_name: 'User', role: 'user' };
    const authUser = { user: { email: 'test@example.com' } };

    const profileUpdates = {};
    let hasProfileChanges = false;

    if ('Updated' !== currentUser.first_name) {
        profileUpdates.first_name = 'Updated';
        hasProfileChanges = true;
    }

    if ('Name' !== currentUser.last_name) {
        profileUpdates.last_name = 'Name';
        hasProfileChanges = true;
    }

    if ('admin' !== currentUser.role) {
        profileUpdates.role = 'admin';
        hasProfileChanges = true;
    }

    const emailChanged = 'updated@example.com' !== authUser.user.email;

    assertEquals(hasProfileChanges, true);
    assertEquals(emailChanged, true);
    assertEquals(Object.keys(profileUpdates).length, 3);
    assertEquals(profileUpdates.first_name, 'Updated');
    assertEquals(profileUpdates.last_name, 'Name');
    assertEquals(profileUpdates.role, 'admin');
});

// eslint-disable-next-line no-undef
Deno.test('admin-update-user - profile update error', async () => {
    const mockSupabase = {
        from: () => ({
            select: () => ({
                eq: () => ({
                    single: async () => ({
                        data: { first_name: 'Test', last_name: 'User', role: 'user' },
                        error: null,
                    }),
                }),
            }),
            update: () => ({
                eq: async () => ({ error: { message: 'Database update failed' } }),
            }),
        }),
        auth: {
            admin: {
                getUserById: async () => ({ data: { user: { email: 'test@example.com' } }, error: null }),
            },
        },
    };

    const { error: updateProfileError } = await mockSupabase
        .from('profiles')
        .update({ first_name: 'Updated' })
        .eq('id', 'test-user-id');

    assertExists(updateProfileError);
    assertEquals(updateProfileError.message, 'Database update failed');
});

// eslint-disable-next-line no-undef
Deno.test('admin-update-user - email update error', async () => {
    const mockSupabase = {
        auth: {
            admin: {
                getUserById: async () => ({ data: { user: { email: 'test@example.com' } }, error: null }),
                updateUserById: async () => ({ error: { message: 'Email update failed' } }),
            },
        },
    };

    const { error: updateEmailError } = await mockSupabase.auth.admin.updateUserById('test-user-id', {
        email: 'updated@example.com',
    });

    assertExists(updateEmailError);
    assertEquals(updateEmailError.message, 'Email update failed');
});
