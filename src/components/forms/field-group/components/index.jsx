import '../styles/index.scss';

export default function FieldGroup({ inline = false, children }) {
    if (inline) {
        const items = Array.isArray(children) ? children : [children];

        return (
            <div className='form-group-inline'>
                {items.map((child, idx) => (
                    <div className='form-group-inline__item' key={idx}>
                        {child}
                    </div>
                ))}
            </div>
        );
    }

    return <div className='form-group'>{children}</div>;
}
