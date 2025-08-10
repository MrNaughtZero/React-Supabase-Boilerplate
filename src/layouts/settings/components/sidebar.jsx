import { useNavigate } from 'react-router-dom';
import { errorModalForwardToAtom, hasDataChangedAtom, isSettingsModalOpenAtom } from '@atoms';
import { useAtomValue, useSetAtom } from 'jotai';
import { navigationLists } from '../data/navigation-items';
import '../styles/sidebar.scss';

const SettingsSidebar = () => {
    const navigate = useNavigate();
    const hasDataChanged = useAtomValue(hasDataChangedAtom);
    const setIsSettingsModalOpen = useSetAtom(isSettingsModalOpenAtom);
    const setErrorModalForwardTo = useSetAtom(errorModalForwardToAtom);

    const handleNavigation = (linkTo) => {
        if (linkTo === window.location.pathname) return;
        if (hasDataChanged) {
            setIsSettingsModalOpen(true);
            setErrorModalForwardTo(linkTo);
            return;
        }
        navigate(linkTo);
    };

    return (
        <div className='settings-sidebar'>
            <div className='settings-sidebar__menu'>
                {Object.entries(navigationLists).map(([menuKey, menu]) => (
                    <div key={menuKey} className='settings-sidebar__menu-list'>
                        <div className='settings-sidebar__menu-list-label'>{menu.label}</div>
                        <ul className='settings-sidebar__menu-list-items'>
                            {menu.items.map((item) => (
                                <li
                                    key={item.label}
                                    className={`settings-sidebar__menu-list-item ${
                                        item.linkTo === window.location.pathname
                                            ? 'settings-sidebar__menu-list-item_active'
                                            : ''
                                    }`}
                                    onClick={() => handleNavigation(item.linkTo)}
                                >
                                    <item.icon height={20} width={20} />
                                    <span className='settings-sidebar__menu-list-item-label'>{item.label}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SettingsSidebar;
