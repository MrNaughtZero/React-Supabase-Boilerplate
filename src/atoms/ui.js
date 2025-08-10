import { getLocalStorageBoolean } from '@helpers/storage';
import { atom } from 'jotai';

export const isMenuMinimizedAtom = atom(getLocalStorageBoolean('isMenuMinimized') || false);
export const hasDataChangedAtom = atom(false);
export const isSettingsModalOpenAtom = atom(false);
export const errorModalForwardToAtom = atom(false);
export const isFormSubmittingAtom = atom(false);
export const isEmailLinkExpiredAtom = atom(false);
export const newUserOtpSentAtom = atom(false);
export const refreshUserDataAtom = atom(true);
export const isContentModalOpenAtom = atom(false);
export const isContentModalErrorAtom = atom(false);
