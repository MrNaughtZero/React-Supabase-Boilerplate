import '../styles/index.scss';

export default function Title({ children, className = '' }) {
    return (
        <div className={`title ${className}`}>
            <h1 className='title__heading'>{children}</h1>
        </div>
    );
}
