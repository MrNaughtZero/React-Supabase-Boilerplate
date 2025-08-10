import { zod } from '../../../dependancies/zod.js';

export const commonPatterns = {
    email: zod.z.email('Please enter a valid email address').min(1, 'Email is required'),
    username: zod.z
        .string()
        .min(3, 'Username must be at least 3 characters')
        .max(64, 'Username must be less than 64 characters')
        .regex(/^[a-zA-Z0-9]+$/, 'Username can only contain letters and numbers')
        .min(1, 'Username is required'),

    password: zod.z
        .string()
        .min(8, 'Password must be at least 8 characters')
        .max(128, 'Password must be less than 128 characters')
        .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
        .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
        .regex(/[0-9]/, 'Password must contain at least one number')
        .min(1, 'Password is required'),

    firstName: zod.z
        .string()
        .min(2, 'Name must be at least 2 characters')
        .max(50, 'Name must be less than 50 characters')
        .regex(/^[a-zA-Z]+$/, 'Name can only contain letters')
        .min(1, 'Name is required'),

    lastName: zod.z
        .string()
        .min(2, 'Name must be at least 2 characters')
        .max(50, 'Name must be less than 50 characters')
        .regex(/^[a-zA-Z]+$/, 'Name can only contain letters')
        .min(1, 'Name is required'),

    phone: zod.z
        .string()
        .regex(/^[+]?[1-9][\d]{0,15}$/, 'Please enter a valid phone number')
        .min(1, 'Phone number is required'),

    url: zod.z.url('Please enter a valid URL').min(1, 'URL is required'),

    requiredString: (fieldName = 'This field') => zod.z.string().min(1, `${fieldName} is required`),

    optionalString: zod.z.string().optional(),

    number: zod.z.number({ invalid_type_error: 'Must be a number' }).min(1, 'This field is required'),

    positiveNumber: zod.z
        .number({ invalid_type_error: 'Must be a number' })
        .positive('Must be a positive number')
        .min(1, 'This field is required'),
};

export default commonPatterns;
