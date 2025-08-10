import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ReactComponent as MinimizeIcon } from '@assets/icons/minimize.svg';
import { isMenuMinimizedAtom, userAtom } from '@atoms/index';
import { useAtom, useAtomValue } from 'jotai';
import { getNavigationLists } from '../data/navigation-items';
import '../styles/sidebar.scss';

export default function Sidebar() {
    const navigate = useNavigate();
    const user = useAtomValue(userAtom);
    const [expandedItems, setExpandedItems] = useState(new Set());
    const [isMenuMinimized, setIsMenuMinimized] = useAtom(isMenuMinimizedAtom);
    const [floatingDropdown, setFloatingDropdown] = useState({ show: false, item: null, position: { x: 0, y: 0 } });
    const [isMobileScreen, setIsMobileScreen] = useState(() => window.innerWidth < 768);

    const navigationLists = getNavigationLists(user?.profile?.role);

    useEffect(() => {
        const handleResize = () => {
            setIsMobileScreen(window.innerWidth < 768);
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        if (!isMenuMinimized) {
            setFloatingDropdown({ show: false, item: null, position: { x: 0, y: 0 } });
        }
    }, [isMenuMinimized]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (floatingDropdown.show && !event.target.closest('.sidebar')) {
                setFloatingDropdown({ show: false, item: null, position: { x: 0, y: 0 } });
            }
        };

        document.addEventListener('click', handleClickOutside);
        return () => {
            document.removeEventListener('click', handleClickOutside);
        };
    }, [floatingDropdown.show]);

    const toggleItem = (itemLabel) => {
        setExpandedItems((prev) => {
            const newSet = new Set(prev);
            if (newSet.has(itemLabel)) {
                newSet.delete(itemLabel);
            } else {
                newSet.clear();
                newSet.add(itemLabel);
            }
            return newSet;
        });
    };

    const handleNavigation = (linkTo) => {
        navigate(linkTo);
        if (isMobileScreen) {
            window.dispatchEvent(new CustomEvent('mobileMenuToggle', { detail: { isOpen: false } }));
        }
    };

    const handleItemClick = (item, event) => {
        if (item.children) {
            if (isMenuMinimized && !isMobileScreen) {
                const rect = event.currentTarget.getBoundingClientRect();
                setFloatingDropdown({
                    show: true,
                    item: item,
                    position: { x: rect.right + 10, y: rect.top },
                });
            } else {
                toggleItem(item.label);
            }
        } else {
            setExpandedItems(new Set());
            setFloatingDropdown({ show: false, item: null, position: { x: 0, y: 0 } });
            handleNavigation(item.linkTo);
        }
    };

    return (
        <div className={`sidebar ${isMenuMinimized ? 'sidebar--minimized' : ''}`}>
            {isMenuMinimized && (
                <div
                    className='sidebar__minimize'
                    onClick={() => {
                        setIsMenuMinimized(!isMenuMinimized);
                    }}
                >
                    <MinimizeIcon />
                </div>
            )}
            <div className='sidebar__menu'>
                {Object.entries(navigationLists).map(([menuKey, menuItems]) => (
                    <ul key={menuKey} className='sidebar__menu-list'>
                        {menuItems.map((item) => (
                            <li key={item.label}>
                                <div
                                    className={`sidebar__menu-list-item ${
                                        item.linkTo === window.location.pathname ? 'sidebar__menu-list-item_active' : ''
                                    }`}
                                    onClick={(e) => handleItemClick(item, e)}
                                >
                                    <item.icon height={20} width={20} />
                                    <span className='sidebar__menu-list-item-label'>{item.label}</span>
                                </div>
                                {item.children && expandedItems.has(item.label) && (
                                    <ul className='sidebar__menu-list-children'>
                                        {item.children.map((child) => (
                                            <li
                                                key={child.label}
                                                className={`sidebar__menu-list-item sidebar__menu-list-item_child ${
                                                    child.linkTo === window.location.pathname
                                                        ? 'sidebar__menu-list-item_active'
                                                        : ''
                                                }`}
                                                onClick={() => {
                                                    handleNavigation(child.linkTo);
                                                }}
                                            >
                                                <child.icon />
                                                <span className='sidebar__menu-list-item-label'>{child.label}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </li>
                        ))}
                    </ul>
                ))}
            </div>

            {floatingDropdown.show && floatingDropdown.item && (
                <div
                    className='sidebar__floating-dropdown'
                    style={{
                        position: 'absolute',
                        left: floatingDropdown.position.x,
                        top: floatingDropdown.position.y,
                        zIndex: 1000,
                    }}
                >
                    <div className='sidebar__floating-dropdown-header'>{floatingDropdown.item.label}</div>
                    <ul className='sidebar__floating-dropdown-content'>
                        {floatingDropdown.item.children.map((child) => (
                            <li
                                key={child.label}
                                className='sidebar__floating-dropdown-item'
                                onClick={() => {
                                    handleNavigation(child.linkTo);
                                    setFloatingDropdown({ show: false, item: null, position: { x: 0, y: 0 } });
                                }}
                            >
                                <child.icon />
                                <span>{child.label}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}
