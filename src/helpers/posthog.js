export function reportError({ error, source = 'manual', posthog, extraInfo = {} }) {
    if (import.meta.env.DEV) {
        console.error(`[Error] Source: ${source}`, error, extraInfo);
    } else {
        posthog.captureException(error, {
            source,
            ...extraInfo,
        });
    }
}
