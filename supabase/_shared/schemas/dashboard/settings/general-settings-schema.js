import { zod } from '../../../../dependancies/zod.js';
import { commonPatterns } from '../../common/patterns.js';

const generalSettingsSchema = zod.z.object({
    firstName: commonPatterns.firstName,
    lastName: commonPatterns.lastName,
    email: commonPatterns.email,
});

export default generalSettingsSchema;
