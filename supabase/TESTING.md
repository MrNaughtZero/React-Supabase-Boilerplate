# Edge Function Testing

Simple tests for your Supabase Edge Functions using Deno's built-in testing framework.

## Quick Start

Run all tests:

```bash
deno test --allow-all
```

Run specific function tests:

```bash
deno test --allow-all functions/auth-register/auth-register.test.js
deno test --allow-all functions/admin-users/admin-users.test.js
deno test --allow-all functions/admin-update-user/admin-update-user.test.js
```

## Test Structure

-   **`test-setup.js`** - Mock utilities and test helpers
-   **`auth-register.test.js`** - Tests for user registration
-   **`admin-users.test.js`** - Tests for fetching user lists
-   **`admin-update-user.test.js`** - Tests for updating user data

## What's Tested

### Auth Register

-   ✅ Successful user registration
-   ✅ Validation errors
-   ✅ Password mismatch
-   ✅ Missing required fields

### Admin Users

-   ✅ Successful user fetching
-   ✅ Database errors
-   ✅ Auth errors
-   ✅ User data formatting

### Admin Update User

-   ✅ Successful user updates
-   ✅ Validation errors
-   ✅ User not found scenarios
-   ✅ Update errors

## Adding New Tests

1. Create a new test file: `your-function.test.js`
2. Import test utilities: `import { createMockSupabase, createMockRequest } from '../../test-setup.js'`
3. Write tests using Deno's `Deno.test()` function
4. Use `assertEquals()` and `assertExists()` for assertions

## Mock Data

The test setup provides:

-   Mock Supabase client with realistic responses
-   Mock request objects
-   Mock validation schemas

Tests are isolated and don't require a real database connection.
