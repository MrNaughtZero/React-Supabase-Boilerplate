import { atom } from 'jotai';

export const authAtom = atom({
    isAuthenticated: false,
    isLoading: true,
    showLoader: true,
    hasCheckedAuth: false,
});
