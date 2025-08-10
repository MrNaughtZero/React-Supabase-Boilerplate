import { zod } from '../../../../dependancies/zod.js';
import { commonPatterns } from '../../common/patterns.js';

const securitySettingsSchema = zod.z
    .object({
        currentPassword: commonPatterns.password,
        newPassword: commonPatterns.password,
        confirmPassword: zod.z.string().min(1, 'Please confirm your password'),
    })
    .refine((data) => data.newPassword === data.confirmPassword, {
        message: 'Passwords must match',
        path: ['confirmPassword'],
    });

export default securitySettingsSchema;
