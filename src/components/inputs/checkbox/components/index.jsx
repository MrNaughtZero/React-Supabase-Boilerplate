import { ReactComponent as CheckboxTick } from '@assets/icons/checkbox-tick.svg';
import '../styles/index.scss';

export default function Checkbox({ label, disabled = false, id, className = '', registration, error, ...props }) {
    const checkboxId = id || `checkbox-${Math.random().toString(36).substr(2, 9)}`;

    return (
        <div className={`checkbox-wrapper ${className}`}>
            <label htmlFor={checkboxId} className={`checkbox-wrapper__label ${disabled ? 'disabled' : ''}`}>
                <input
                    type='checkbox'
                    id={checkboxId}
                    disabled={disabled}
                    className='checkbox-wrapper__input'
                    {...registration}
                    {...props}
                />
                <span className='checkbox-wrapper__custom'>
                    <CheckboxTick width={12} height={12} className='checkbox-wrapper__tick' />
                </span>
                <div className='checkbox-wrapper__content'>
                    {label && (
                        <span className='checkbox-wrapper__text' dangerouslySetInnerHTML={{ __html: label }}></span>
                    )}
                    {error && <span className='checkbox-wrapper__error'>{error.message}</span>}
                </div>
            </label>
        </div>
    );
}
