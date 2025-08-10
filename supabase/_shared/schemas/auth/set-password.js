import { zod } from '../../../dependancies/zod.js';
import { commonPatterns } from '../common/patterns.js';

const setPasswordSchema = zod.z
    .object({
        password: commonPatterns.password,
        confirmPassword: zod.z.string().min(1, 'Please confirm your password'),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: 'Passwords must match',
        path: ['confirmPassword'],
    });

export default setPasswordSchema;
