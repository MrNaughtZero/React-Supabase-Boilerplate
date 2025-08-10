import { atom } from 'jotai';

export const userAtom = atom({
    uuid: '',
    profile: {
        email: {
            current: '',
            newEmail: false,
            canResendOtp: false,
        },
        firstName: '',
        lastName: '',
        role: '',
    },
});
