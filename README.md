# React Supabase Boilerplate

A modern, production-ready React application boilerplate built with Vite, Supabase, and best practices for authentication, routing, and state management.

## 🚀 Features

-   **Modern React 18** with Vite for fast development
-   **Supabase Integration** for backend services (auth, database, storage)
-   **Type-safe Forms** with React Hook Form + Zod validation
-   **State Management** with Jotai atoms
-   **Routing** with React Router v6 and protected routes
-   **Authentication System** with login, register, password reset
-   **Role-based Access Control** (Admin, User roles)
-   **Modern UI Components** with SCSS styling
-   **Error Boundaries** and error handling
-   **PostHog Error Tracking** integration
-   **ESLint + Prettier** for code quality
-   **Responsive Design** with mobile-first approach

## 🛠️ Tech Stack

### Frontend

-   **React V18** - UI library
-   **Vite V5** - Build tool and dev server
-   **React Router DOM** - Client-side routing
-   **React Hook Form** - Form management
-   **Zod** - Schema validation
-   **Jotai** - State management
-   **SCSS** - CSS preprocessor

### Backend & Services

-   **Supabase** - Backend-as-a-Service
-   **PostHog** - Error tracking and monitoring
-   **SendGrid** - Email service integration via Supabase

### UI Components

-   **React Select** - Enhanced select inputs
-   **React Modal** - Modal dialogs
-   **React Toastify** - Toast notifications
-   **React Table** - Data tables

### Development Tools

-   **ESLint** - Code linting
-   **Prettier** - Code formatting
-   **Sass** - CSS preprocessing

## 📁 Project Structure

```
react-supa-boilerplate/
├── src/
│   ├── atoms/           # Jotai state atoms
│   ├── components/       # Reusable UI components
│   │   ├── alerts/      # Alert components
│   │   ├── buttons/     # Button components
│   │   ├── forms/       # Form components
│   │   ├── inputs/      # Input components
│   │   ├── modals/      # Modal components
│   │   ├── tables/      # Table components
│   │   ├── wrappers/    # Route wrappers
│   │   └── guards/      # Route guards
│   ├── hooks/           # Custom React hooks
│   ├── layouts/         # Page layouts
│   ├── pages/           # Page components
│   │   ├── auth/        # Authentication pages
│   │   ├── dashboard/   # Dashboard pages
│   │   └── admin/       # Admin pages
│   ├── router/          # Routing configuration
│   ├── styles/          # Global styles and SCSS
│   ├── helpers/         # Utility functions
│   └── common/          # Shared components
├── supabase/            # Supabase configuration
│   ├── _shared/         # Shared utilities
│   ├── functions/       # Edge functions
│   ├── dependancies/    # Supabase dependencies
│   └── config.toml     # Supabase config
├── public/              # Static assets
└── dist/                # Build output
```

## 🚀 Quick Start

### Prerequisites

-   Node.js 18+
-   npm or yarn
-   Supabase CLI (optional, for local development)

### 1. Clone and Install

```bash
git clone https://github.com/MrNaughtZero/React-Supabase-Boilerplate
cd react-supa-boilerplate
npm install
```

### 2. Environment Setup

Create a `.env` file in the root directory:

```env
# Supabase Configuration
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

# Environment Configuration
VITE_DEV=true

# Domain Configuration
VITE_FRONT_DOMAIN=your-main-website-domain.com
VITE_APP_DOMAIN=your-app-domain.com

# Application Settings
VITE_SITE_NAME=Demo Site
VITE_REPORT_ISSUE_EMAIL=support@yourapp.com

# PostHog Error Tracking
VITE_PUBLIC_POSTHOG_KEY=your_posthog_key
VITE_PUBLIC_POSTHOG_HOST=https://app.posthog.com

# Supabase Configuration
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_SUPABASE_SERVICE_KEY=your_supabase_service_key

# Email Service (SendGrid)
VITE_SENDGRID_API_KEY=your_sendgrid_api_key
```

### 3. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## 🔧 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run test:edge    # Run Supabase edge function tests
npm run test:edge:watch # Run edge function tests in watch mode
```

## 🏗️ Architecture Overview

### State Management with Jotai

The application uses Jotai for lightweight, atomic state management:

```javascript
// src/atoms/auth.js
export const authAtom = atom({
    isAuthenticated: false,
    isLoading: true,
    showLoader: true,
    hasCheckedAuth: false,
});

// Usage in components
const [auth, setAuth] = useAtom(authAtom);
```

### Authentication Flow

1. **Login/Register** → Supabase Auth
2. **Session Management** → Jotai atoms
3. **Route Protection** → Wrapper components
4. **Role-based Access** → Guard components

### Form Handling

Forms use React Hook Form with Zod validation:

```javascript
import { Form } from '@components/forms/form';
import { loginSchema } from '@schemas';

<Form schema={loginSchema} onSubmit={handleSubmit}>
    {(methods) => (
        <Input label='Email' registration={methods.register('email')} error={methods.formState.errors.email} />
    )}
</Form>;
```

### Error Handling & Boundaries

The application uses React Error Boundaries to catch and handle JavaScript errors gracefully:

```javascript
import { ErrorBoundary } from 'react-error-boundary';
import { ErrorBoundary as CustomErrorBoundary } from './components/boundaries';

<ErrorBoundary FallbackComponent={CustomErrorBoundary}>
    <App />
</ErrorBoundary>;
```

### PostHog Error Tracking

PostHog is configured for error tracking and monitoring, not analytics. It captures exceptions and errors throughout the application:

```javascript
import { reportError } from '@helpers/posthog';

// Report errors with context
reportError({
    error,
    source: 'auth.getCurrentUser',
    posthog,
    extraInfo: { userId: user.id },
});
```

## 🎨 Component System

### Form Components

-   **Form**: Wrapper with validation and submission handling
-   **FieldGroup**: Groups related form fields
-   **Input**: Styled input components with error handling
-   **Note**: Form helper text and notes

### Layout Components

-   **AuthLayout**: Authentication page layout
-   **DashboardLayout**: Main application layout
-   **SettingsLayout**: Settings page layout

### Utility Components

-   **Button**: Consistent button styling
-   **Card**: Content container
-   **Modal**: Dialog overlays
-   **Toast**: Notification system
-   **Loader**: Loading states
-   **Breadcrumb**: Navigation breadcrumbs

## 🔐 Authentication & Authorization

### User Roles

-   **User**: Basic authenticated access
-   **Admin**: Administrative functions

### Protected Routes

```javascript
// Admin route with role guard
<Route
    path='/admin/users'
    element={
        <AdminGuard>
            <DashboardWrapper>
                <DashboardLayout title='User Management'>
                    <AdminUsers />
                </DashboardLayout>
            </DashboardWrapper>
        </AdminGuard>
    }
/>
```

### Authentication Hooks

```javascript
import { useAuth } from '@hooks/useAuth';

const { isAuthenticated, checkAuthentication } = useAuth();
```

## 🎯 Routing Structure

### Public Routes

-   `/auth/login` - User login
-   `/auth/register` - User registration
-   `/auth/forgot/password` - Password reset
-   `/auth/set/password` - Set new password

### Protected Routes

-   `/` - Dashboard home
-   `/settings/general` - General settings
-   `/settings/security` - Security settings

### Admin Routes

-   `/admin/users` - User management

## 🎨 Styling System

### SCSS Architecture

-   **Variables**: Colors, fonts, spacing, shadows
-   **Mixins**: Reusable style patterns
-   **Global Styles**: Reset, typography, containers
-   **Component Styles**: Scoped component styling

### Design Tokens

```scss
// Colors
$primaryColor: #6a3ce2;
$accentColor: #eceafd;
$bodyText: #3b3b3b;

// Spacing & Typography
$radius: 8px;
$transition: 300ms;
$shadow: 0 2px 4px -1px rgba(7, 14, 35, 0.08);
```

## 🔧 Configuration

### Vite Configuration

Path aliases for clean imports:

```javascript
resolve: {
    alias: {
        '@': path.resolve(__dirname, './src'),
        '@components': path.resolve(__dirname, './src/components'),
        '@pages': path.resolve(__dirname, './src/pages'),
        '@hooks': path.resolve(__dirname, './src/hooks'),
        // ... more aliases
    }
}
```

### ESLint Configuration

Modern ESLint setup with React-specific rules and import sorting:

```javascript
// Import sorting and React best practices
'simple-import-sort/imports': 'error',
'react/jsx-no-target-blank': 'off',
'react-hooks/exhaustive-deps': 'off'
```

### Prettier Configuration

Consistent code formatting:

```json
{
    "tabWidth": 4,
    "useTabs": false,
    "singleQuote": true,
    "printWidth": 120
}
```

## 📱 Responsive Design

The application is built with a mobile-first approach using:

-   CSS Grid and Flexbox for layouts
-   SCSS mixins for responsive breakpoints
-   Touch-friendly component sizing
-   Adaptive typography and spacing

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

### Environment Variables for Production

Ensure all required environment variables are set in your hosting platform:

#### **Environment Configuration**

| Variable   | Description                                         | Example          |
| ---------- | --------------------------------------------------- | ---------------- |
| `VITE_DEV` | Set to `false` in production, `true` in development | `VITE_DEV=false` |

#### **Domain Configuration**

| Variable            | Description                                             | Example                                       |
| ------------------- | ------------------------------------------------------- | --------------------------------------------- |
| `VITE_FRONT_DOMAIN` | Your main website domain (used for redirects and links) | `VITE_FRONT_DOMAIN=https://yourcompany.com`   |
| `VITE_APP_DOMAIN`   | The domain where your React app is hosted               | `VITE_APP_DOMAIN=https://app.yourcompany.com` |

#### **Application Settings**

| Variable                  | Description                                   | Example                                           |
| ------------------------- | --------------------------------------------- | ------------------------------------------------- |
| `VITE_SITE_NAME`          | Display name of your application              | `VITE_SITE_NAME=My Awesome App`                   |
| `VITE_REPORT_ISSUE_EMAIL` | Email address for users to report bugs/issues | `VITE_REPORT_ISSUE_EMAIL=support@yourcompany.com` |

#### **PostHog Error Tracking**

| Variable                   | Description                                     | Example                                            |
| -------------------------- | ----------------------------------------------- | -------------------------------------------------- |
| `VITE_PUBLIC_POSTHOG_KEY`  | Your PostHog project API key for error tracking | `VITE_PUBLIC_POSTHOG_KEY=phc_1234567890abcdef`     |
| `VITE_PUBLIC_POSTHOG_HOST` | PostHog instance URL                            | `VITE_PUBLIC_POSTHOG_HOST=https://app.posthog.com` |

#### **Supabase Configuration**

| Variable                    | Description                                         | Example                                                             |
| --------------------------- | --------------------------------------------------- | ------------------------------------------------------------------- |
| `VITE_SUPABASE_URL`         | Your Supabase project URL                           | `VITE_SUPABASE_URL=https://abcdefghijklmnop.supabase.co`            |
| `VITE_SUPABASE_ANON_KEY`    | Public anonymous key for client-side operations     | `VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`    |
| `VITE_SUPABASE_SERVICE_KEY` | Service role key for admin operations (keep secure) | `VITE_SUPABASE_SERVICE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` |

#### **Email Service (SendGrid)**

| Variable                | Description                                           | Example                                        |
| ----------------------- | ----------------------------------------------------- | ---------------------------------------------- |
| `VITE_SENDGRID_API_KEY` | SendGrid API key for email functionality via Supabase | `VITE_SENDGRID_API_KEY=SG.1234567890abcdef...` |

### Supabase Setup

1. **Install Supabase CLI**

    ```bash
    npm install -g supabase
    # or using Homebrew on macOS
    brew install supabase/tap/supabase
    ```

2. **Start local Supabase development environment**

    ```bash
    # Initialize Supabase in your project (if not already done)
    supabase init

    # Start local Supabase services using Docker
    supabase start
    ```

3. **Update local Supabase configuration**

    Update `supabase/config.toml` with your local development URLs:

    ```toml
    [auth]
    site_url = "http://localhost:5173"
    additional_redirect_urls = ["http://localhost:5173", "http://localhost:5174"]
    ```

4. **For production deployment, create a project** at [supabase.com](https://supabase.com)

5. **Get your project credentials** from Settings > API in the Supabase dashboard

6. **Set up environment variables** with your Supabase URL and keys

7. **Set up SendGrid integration** for email functionality

8. **Configure authentication settings** in your Supabase dashboard

#### **Database Schema Setup**

##### **Profiles Table**

Create the following table in your Supabase SQL editor:

```sql
CREATE TABLE public.profiles (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    role TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Create index for better query performance
CREATE INDEX idx_profiles_id ON public.profiles(id);
CREATE INDEX idx_profiles_role ON public.profiles(role);
```

##### **Row Level Security (RLS) Policies for Profiles**

Enable RLS on the profiles table and create the following policies:

```sql
-- Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Policy: Users can update own profile
CREATE POLICY "Users can update own profile"
ON public.profiles
FOR UPDATE
TO authenticated
USING (
  (SELECT auth.uid()) = id
)
WITH CHECK (
  (SELECT auth.uid()) = id
);

-- Policy: Users can view own profile
CREATE POLICY "Users can view own profile"
ON public.profiles
FOR SELECT
TO public
USING (
  (SELECT auth.uid()) = id
);
```

##### **Trigger for Role Change Prevention**

Create the trigger function and trigger:

```sql
-- Function to prevent role changes
CREATE OR REPLACE FUNCTION public.prevent_role_change()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  IF NEW.role IS DISTINCT FROM OLD.role THEN
    RAISE EXCEPTION 'You are not allowed to change your role';
  END IF;
  RETURN NEW;
END
$$;

-- Create trigger on profiles table
CREATE TRIGGER block_role_changes
    BEFORE UPDATE ON public.profiles
    FOR EACH ROW
    EXECUTE FUNCTION prevent_role_change();
```

##### **Email Change Management Function**

Create the function to cancel email change:

```sql
CREATE OR REPLACE FUNCTION public.cancel_email_change()
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
    user_id uuid;
BEGIN
    user_id := auth.uid();

    UPDATE auth.users
    SET
        email_change = '',
        email_change_token_current = '',
        email_change_token_new = '',
        email_change_sent_at = null
    WHERE id = user_id;

    RETURN jsonb_build_object('success', true);
END;
$$;
```

##### **Notifications Table**

Create the following table in your Supabase SQL editor:

```sql
CREATE TABLE public.notifications (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    status TEXT NOT NULL DEFAULT 'unread',
    message TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create index for better query performance
CREATE INDEX idx_notifications_user_id ON public.notifications(user_id);
CREATE INDEX idx_notifications_status ON public.notifications(status);
CREATE INDEX idx_notifications_created_at ON public.notifications(created_at);


-- Enable realtime for live notification updates
ALTER PUBLICATION supabase_realtime ADD TABLE public.notifications;
```

##### **Row Level Security (RLS) Policies for Notifications**

Enable RLS on the notifications table and create the following policies:

```sql
-- Enable Row Level Security
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- Policy: Users can mark their own notifications as read
CREATE POLICY "Users can mark their own notifications as read"
ON public.notifications
FOR UPDATE
TO public
USING (
  ((SELECT auth.uid()) = user_id) AND (status = 'unread'::text)
)
WITH CHECK (
  (status = 'read'::text)
);

-- Policy: Users can read their own notifications
CREATE POLICY "Users can read their own notifications"
ON public.notifications
FOR SELECT
TO public
USING (
  (SELECT auth.uid()) = user_id
);

-- Enable realtime for notifications table
ALTER PUBLICATION supabase_realtime ADD TABLE public.notifications;
```

##### **Additional Setup**

6. **Set up database schemas** and additional tables as needed for your application
7. **Configure storage buckets** if you need file upload functionality
8. **Set up edge functions** for custom server-side logic
    - Edge functions are located in the `supabase/functions` directory
    - Deploy using `supabase functions deploy` command
    - Functions can handle custom business logic, webhooks, and API endpoints

## 🧪 Development Workflow

### Code Quality

-   ESLint for code linting
-   Prettier for code formatting
-   Import sorting for consistency
-   React best practices enforcement

### Component Development

1. Create component in appropriate directory
2. Add styles in component's styles folder
3. Export from index.jsx
4. Add to main components index if needed

### Adding New Pages

1. Create page component in `src/pages`
2. Add route in appropriate router file
3. Create layout if needed
4. Add navigation links

## 🧪 Testing

### Supabase Edge Function Testing

The project includes a comprehensive testing setup for Supabase Edge Functions using Deno's built-in testing framework. All tests are located in the `supabase/` directory.

#### Quick Start

Run all edge function tests:

```bash
npm run test:edge
```

Run tests in watch mode:

```bash
npm run test:edge:watch
```

Or run directly with Deno:

```bash
cd supabase
deno test --allow-all
```

#### Test Structure

-   **`test-setup.js`** - Mock utilities and test helpers for Supabase client
-   **`TESTING.md`** - Detailed testing documentation
-   **`deno.json`** - Deno configuration with test tasks
-   **`functions/*/`** - Individual function test files

#### Available Test Commands

```bash
# From project root
npm run test:edge          # Run all edge function tests
npm run test:edge:watch    # Run tests in watch mode

# From supabase directory
deno task test             # Run all tests
deno task test:watch       # Run tests in watch mode
deno task test:coverage    # Run tests with coverage
```

#### What's Tested

##### **Auth Register Function**

-   ✅ Successful user registration
-   ✅ Validation errors
-   ✅ Password mismatch handling
-   ✅ Missing required fields

##### **Admin Users Function**

-   ✅ Successful user fetching
-   ✅ Database error handling
-   ✅ Authentication error handling
-   ✅ User data formatting

##### **Admin Update User Function**

-   ✅ Successful user updates
-   ✅ Validation error handling
-   ✅ User not found scenarios
-   ✅ Update error handling

#### Adding New Tests

1. **Create a new test file**: `your-function.test.js` in the appropriate function directory
2. **Import test utilities**:
    ```javascript
    import { createMockSupabase, createMockRequest } from '../../test-setup.js';
    ```
3. **Write tests using Deno's testing framework**:
    ```javascript
    Deno.test('your-function - test description', async () => {
        const mockSupabase = createMockSupabase();
        // Your test logic here
    });
    ```
4. **Use Deno assertions**:
    ```javascript
    import { assertEquals, assertExists } from 'https://deno.land/std@0.208.0/assert/mod.ts';
    ```

#### Mock Data & Utilities

The test setup provides:

-   **Mock Supabase Client**: Realistic responses for auth, database, and storage operations
-   **Mock Request Objects**: HTTP request simulation
-   **Mock Validation Schemas**: Input validation testing
-   **Isolated Testing**: No real database connection required

#### Test Configuration

The testing setup uses:

-   **Deno Runtime**: Modern JavaScript/TypeScript runtime
-   **Standard Assertions**: Built-in Deno assertion library
-   **Mock Patterns**: Comprehensive mocking for external dependencies
-   **ESLint Integration**: Code quality checks for test files

#### Example Test Structure

```javascript
import { assertEquals, assertExists } from 'https://deno.land/std@0.208.0/assert/mod.ts';
import { createMockSupabase } from '../../test-setup.js';

Deno.test('function-name - successful operation', async () => {
    const mockSupabase = createMockSupabase();

    // Test setup
    const testData = {
        /* your test data */
    };

    // Execute function logic
    const result = await yourFunction(mockSupabase, testData);

    // Assertions
    assertEquals(result.success, true);
    assertExists(result.data);
});
```

#### Running Specific Tests

```bash
# Test specific function
deno test --allow-all functions/auth-register/auth-register.test.js

# Test with specific pattern
deno test --allow-all --filter="auth-register"

# Test with verbose output
deno test --allow-all --verbose
```

## 🔍 Troubleshooting

### Common Issues

1. **Environment Variables**: Ensure all required env vars are set
2. **Supabase Connection**: Check URL and API keys
3. **Build Errors**: Clear node_modules and reinstall
4. **Routing Issues**: Verify route configuration and guards

### Development Tips

-   Use React DevTools for debugging
-   Check browser console for errors
-   Verify Supabase dashboard for backend issues
-   Use PostHog for error tracking and monitoring

## 📚 Additional Resources

-   [React Documentation](https://react.dev/)
-   [Supabase Documentation](https://supabase.com/docs)
-   [Vite Documentation](https://vitejs.dev/)
-   [Jotai Documentation](https://jotai.org/)
-   [React Hook Form](https://react-hook-form.com/)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Ensure code quality (linting, formatting)
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

---

Built with ❤️ using modern web technologies
