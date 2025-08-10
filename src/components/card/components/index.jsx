import '../styles/index.scss';

export default function Card({ children, className = '', title = '', subText }) {
    return (
        <div className={`card ${className}`}>
            <div className='card__header'>
                {title && <h3 className='card__header__title'>{title}</h3>}
                {subText && <span className='card__header__sub-text'>{subText}</span>}
            </div>
            <div className='card__body'>{children}</div>
        </div>
    );
}
