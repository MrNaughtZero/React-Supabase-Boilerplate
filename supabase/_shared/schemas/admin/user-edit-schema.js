import { zod } from '../../../dependancies/zod.js';
import { commonPatterns } from '../common/patterns.js';

const userEditSchema = zod.z.object({
    first_name: commonPatterns.firstName,
    last_name: commonPatterns.lastName,
    email: commonPatterns.email,
    role: zod.z.enum(['user', 'admin'], {
        required_error: 'Role is required',
        invalid_type_error: 'Role must be either user or admin',
    }),
});

export default userEditSchema;
