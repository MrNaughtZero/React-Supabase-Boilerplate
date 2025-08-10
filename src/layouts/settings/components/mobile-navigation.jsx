import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ReactComponent as BackArrowIcon } from '@assets/icons/back-arrow.svg';
import { ReactComponent as ChevronDownIcon } from '@assets/icons/chevron-down.svg';
import { navigationLists } from '../data/navigation-items';
import '../styles/mobile-navigation.scss';

const MobileNavigation = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [activeItem, setActiveItem] = useState(() => {
        const allItems = Object.values(navigationLists).flatMap((menu) => menu.items);
        return allItems.find((item) => item.linkTo === location.pathname) || null;
    });
    const [isOpen, setIsOpen] = useState(false);

    const handleNavigation = (linkTo) => {
        navigate(linkTo);
        setIsOpen(false);
    };

    useEffect(() => {
        const allItems = Object.values(navigationLists).flatMap((menu) => menu.items);
        const newActiveItem = allItems.find((item) => item.linkTo === location.pathname) || null;
        setActiveItem(newActiveItem);
    }, [location.pathname]);

    return (
        <div className='mobile-navigation'>
            {!isOpen && (
                <div className='mobile-navigation__header' onClick={() => setIsOpen(!isOpen)}>
                    <div className='mobile-navigation__header__left'>
                        <div className='mobile-navigation__header__left__icon'>
                            <activeItem.icon width={20} height={20} />
                        </div>
                        <span>{activeItem.label}</span>
                    </div>
                    <div className='mobile-navigation__header__right'>
                        <ChevronDownIcon width={14} height={14} />
                    </div>
                </div>
            )}
            {isOpen && (
                <div className='mobile-navigation__content'>
                    <div className='mobile-navigation__content__header'>
                        <div className='mobile-navigation__content__header__back-button'>
                            <BackArrowIcon width={24} height={24} onClick={() => setIsOpen(false)} />
                        </div>
                        <div className='mobile-navigation__content__header__active-item'>
                            <activeItem.icon width={20} height={20} />
                            <span>{activeItem.label}</span>
                        </div>
                    </div>

                    <div className='mobile-navigation__content__list'>
                        {Object.entries(navigationLists).map(([menuKey, menu]) => (
                            <div key={menuKey} className='mobile-navigation__content__list-menu'>
                                <div className='mobile-navigation__content__list-menu-label'>{menu.label}</div>
                                <ul className='mobile-navigation__content__list-menu-items'>
                                    {menu.items.map((item) => (
                                        <li
                                            key={item.label}
                                            className={`mobile-navigation__content__list-menu-item ${
                                                item.linkTo === location.pathname
                                                    ? 'mobile-navigation__content__list-menu-item_active'
                                                    : ''
                                            }`}
                                            onClick={() => handleNavigation(item.linkTo)}
                                        >
                                            <item.icon height={20} width={20} />
                                            <span className='mobile-navigation__content__list-menu-item-label'>
                                                {item.label}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default MobileNavigation;
