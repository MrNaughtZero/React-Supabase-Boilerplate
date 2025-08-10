import { reportError } from './posthog';

export const setLocalStorage = (key, value, posthog) => {
    try {
        return localStorage.setItem(key, value);
    } catch (error) {
        if (posthog) {
            reportError({
                error,
                source: 'storage.setLocalStorage',
                posthog,
                extraInfo: { key, value },
            });
        } else {
            console.warn('Failed to set localStorage:', error);
        }
        return false;
    }
};

export const getLocalStorage = (key, posthog) => {
    try {
        return localStorage.getItem(key);
    } catch (error) {
        if (posthog) {
            reportError({
                error,
                source: 'storage.getLocalStorage',
                posthog,
                extraInfo: { key },
            });
        } else {
            console.warn('Failed to get localStorage:', error);
        }
        return null;
    }
};

export const setLocalStorageBoolean = (key, value, posthog) => {
    try {
        return localStorage.setItem(key, value.toString());
    } catch (error) {
        if (posthog) {
            reportError({
                error,
                source: 'storage.setLocalStorageBoolean',
                posthog,
                extraInfo: { key, value },
            });
        } else {
            console.warn('Failed to set localStorage boolean:', error);
        }
        return false;
    }
};

export const getLocalStorageBoolean = (key, posthog) => {
    try {
        const value = localStorage.getItem(key);
        return value === 'true';
    } catch (error) {
        if (posthog) {
            reportError({
                error,
                source: 'storage.getLocalStorageBoolean',
                posthog,
                extraInfo: { key },
            });
        } else {
            console.warn('Failed to get localStorage boolean:', error);
        }
        return false;
    }
};
