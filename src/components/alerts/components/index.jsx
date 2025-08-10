import { ReactComponent as AlertIcon } from '@assets/icons/error-triangle.svg';
import { Button } from '@components/buttons';
import '../styles/index.scss';

export default function Alert({ type, title, message, btn, onClick, buttons }) {
    return (
        <div className={`alert alert--${type}`}>
            <div className='alert__left'>
                <AlertIcon width={24} height={24} />
            </div>
            <div className='alert__right'>
                <h3>{title}</h3>
                <p>{message}</p>
                {buttons ? (
                    <div className='alert__actions'>
                        {buttons.map((button, index) => (
                            <span
                                key={index}
                                className='alert__action-link'
                                onClick={button.onClick}
                                role='button'
                                tabIndex={0}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        button.onClick();
                                    }
                                }}
                            >
                                {button.label}
                            </span>
                        ))}
                    </div>
                ) : (
                    btn && <Button label={btn} color='black' onClick={() => onClick()} fullWidth={false} />
                )}
            </div>
        </div>
    );
}
