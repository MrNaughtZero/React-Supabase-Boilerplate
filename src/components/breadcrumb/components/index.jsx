import { Link } from 'react-router-dom';
import { ReactComponent as ChevronIcon } from '@assets/icons/chevron-right.svg';
import '../styles/index.scss';

export default function Breadcrumb({ items = [] }) {
    const breadcrumbItems =
        items.length > 0
            ? items
            : [
                  {
                      name: 'Home',
                      path: '/',
                  },
                  {
                      name: 'Users',
                      path: '/admin/users',
                  },
              ];

    return (
        <nav className='breadcrumb' aria-label='Breadcrumb'>
            <ol className='breadcrumb__list'>
                {breadcrumbItems.map((item, index) => (
                    <li key={item.path} className='breadcrumb__item'>
                        {index > 0 && <ChevronIcon className='breadcrumb__separator' width={16} height={16} />}
                        {index === breadcrumbItems.length - 1 ? (
                            <span className='breadcrumb__current' aria-current='page'>
                                {item.name}
                            </span>
                        ) : (
                            <Link to={item.path} className='breadcrumb__link'>
                                {item.name}
                            </Link>
                        )}
                    </li>
                ))}
            </ol>
        </nav>
    );
}
