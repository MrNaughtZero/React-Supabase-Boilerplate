import { zod } from '../../../dependancies/zod.js';
import { commonPatterns } from '../common/patterns.js';

const registerSchema = zod.z
    .object({
        firstName: commonPatterns.firstName,
        lastName: commonPatterns.lastName,
        email: commonPatterns.email,
        password: commonPatterns.password,
        confirmPassword: zod.z.string().min(1, 'Please confirm your password'),
        agreeToTerms: zod.z
            .boolean()
            .refine((val) => val === true, 'You must agree to the Terms of Service and Privacy Policy'),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: 'Passwords must match',
        path: ['confirmPassword'],
    });

export default registerSchema;
