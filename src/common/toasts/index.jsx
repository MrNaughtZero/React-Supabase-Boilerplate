import { toast } from 'react-toastify';
import { ToastBlock } from '@components/toast-blocks';

export const showToast = (type, heading, subMessage) => {
    toast(<ToastBlock heading={heading} subMessage={subMessage} />, {
        type: type,
        autoClose: 5000,
        closeButton: false,
        pauseOnHover: true,
        pauseOnFocusLoss: true,
        closeOnClick: true,
        delay: 250,
        position: 'top-right',
    });
};

export const hideAllToasts = () => {
    toast.dismiss();
};
