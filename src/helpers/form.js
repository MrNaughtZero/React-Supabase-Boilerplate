export const withMinimumDelay = async (submissionFn, setSubmittingFn, minDelay = 800) => {
    setSubmittingFn(true);
    const startTime = Date.now();

    try {
        await submissionFn();
    } finally {
        const elapsedTime = Date.now() - startTime;
        const remainingTime = Math.max(0, minDelay - elapsedTime);

        setTimeout(() => {
            setSubmittingFn(false);
        }, remainingTime);
    }
};
