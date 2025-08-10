import { Button } from '@components/buttons';
import '../styles/index.scss';

export default function CustomErrorBoundary({ error }) {
    const handleReportBug = () => {
        const errorDetails = `
Error Details:
${error?.toString()}

Stack Trace:
${error?.stack || 'No stack trace available'}

Additional Info:
${JSON.stringify(error, null, 2)}
    `.trim();

        const subject = encodeURIComponent('Bug Report');
        const body = encodeURIComponent(errorDetails);
        const emailAddress = import.meta.env.VITE_REPORT_ISSUE_EMAIL || '';

        window.open(`mailto:${emailAddress}?subject=${subject}&body=${body}`, '_blank');
    };

    return (
        <div className='error-boundary'>
            <div className='error-boundary__container'>
                <h1 className='error-boundary__title'>Oops! Something went wrong</h1>

                <p className='error-boundary__message'>
                    We&apos;re sorry, but something unexpected happened. Please report the error below and we will fix
                    it as soon as possible.
                </p>

                <div className='error-boundary__actions'>
                    <Button className='btn btn--red' onClick={handleReportBug}>
                        Report Bug
                    </Button>

                    <Button className='btn btn--black' onClick={() => (window.location.href = '/')}>
                        Go to Dashboard
                    </Button>
                </div>

                {import.meta.env.DEV && error && (
                    <div className='error-boundary__details'>
                        <h3>Error Details (Development Mode):</h3>
                        <pre>{error.toString()}</pre>
                        {error.stack && (
                            <details>
                                <summary>Stack Trace</summary>
                                <pre>{error.stack}</pre>
                            </details>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
