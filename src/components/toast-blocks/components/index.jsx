import 'react-toastify/dist/ReactToastify.css';
import '../styles/index.scss';

export default function CustomToast({ heading, subMessage }) {
    return (
        <div className='custom-toast'>
            <h4 className='custom-toast__heading'>{heading}</h4>
            <p className='custom-toast__sub-message'>{subMessage}</p>
        </div>
    );
}
