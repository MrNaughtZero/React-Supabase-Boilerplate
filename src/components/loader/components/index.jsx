import LogoSingle from '@assets/images/logo-single.png';
import '../styles/index.scss';

export default function Loader() {
    return (
        <div className='loader'>
            <div className='loader__inner'>
                <div className='loader__spinner'></div>
                <img src={LogoSingle} alt='Logo' width={50} height={50} />
            </div>
            <div className='loader__text'>
                <span>Just a sec, magic is happening...</span>
            </div>
        </div>
    );
}
