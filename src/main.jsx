import ReactDOM from 'react-dom/client';
import Modal from 'react-modal';
import { PostHogProvider } from 'posthog-js/react';
import App from './app';

Modal.setAppElement('#root');
const options = {
    api_host: import.meta.env.VITE_PUBLIC_POSTHOG_HOST,
    defaults: '2025-05-24',
    capture_exceptions: true,
    capture_errors: true,
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <PostHogProvider apiKey={import.meta.env.VITE_PUBLIC_POSTHOG_KEY} options={options}>
        <App />
    </PostHogProvider>
);
