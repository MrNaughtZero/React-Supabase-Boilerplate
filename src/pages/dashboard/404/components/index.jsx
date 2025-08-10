import { useNavigate } from 'react-router-dom';
import { ReactComponent as NotFoundIcon } from '@assets/images/404.svg';
import { Button } from '@components/buttons';
import '../styles/index.scss';

export default function NotFoundPage() {
    const navigate = useNavigate();

    return (
        <div className='not-found'>
            <NotFoundIcon />
            <h1>Page not found</h1>
            <p>We couldn’t find the page you’re searching for, maybe a typo?</p>
            <Button fullWidth={false} color='black' onClick={() => navigate('/')}>
                Go to Dashboard
            </Button>
        </div>
    );
}
