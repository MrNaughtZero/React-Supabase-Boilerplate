import { ReactComponent as LoadingIcon } from '@assets/icons/loading.svg';
import { isFormSubmittingAtom } from '@atoms';
import { useAtomValue } from 'jotai';
import '../styles/index.scss';

export default function Button({
    type = 'button',
    fullWidth = true,
    color = 'black',
    label,
    children,
    onClick,
    isForm = false,
    className = '',
    disabled = false,
    ...props
}) {
    const isFormSubmitting = useAtomValue(isFormSubmittingAtom);

    return (
        <button
            type={type}
            className={`btn ${fullWidth ? 'btn--full-width' : 'btn--fit-content'} ${color ? `btn--${color}` : ''} ${
                (isFormSubmitting && isForm) || disabled ? 'btn--disabled' : ''
            } ${className}`}
            onClick={() => {
                if (onClick) {
                    onClick();
                }
            }}
            disabled={(isFormSubmitting && isForm) || disabled}
            {...props}
        >
            {isFormSubmitting && isForm ? <LoadingIcon width={20} height={20} /> : label || children}
        </button>
    );
}
