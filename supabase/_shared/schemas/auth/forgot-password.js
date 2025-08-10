import { zod } from '../../../dependancies/zod.js';
import { commonPatterns } from '../common/patterns.js';

const forgotPasswordSchema = zod.z.object({
    email: commonPatterns.email,
});

export default forgotPasswordSchema;
