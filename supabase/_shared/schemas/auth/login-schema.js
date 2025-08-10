import { zod } from '../../../dependancies/zod.js';
import { commonPatterns } from '../common/patterns.js';

const loginSchema = zod.z.object({
    email: commonPatterns.email,
    password: zod.z.string().min(1, 'Password is required'),
});

export default loginSchema;
