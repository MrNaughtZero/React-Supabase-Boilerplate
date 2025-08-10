import { useNavigate } from 'react-router-dom';
import { ReactComponent as UserIcon } from '@assets/images/user.svg';
import { authAtom, userAtom } from '@atoms';
import { handleLogout } from '@helpers/auth';
import { useAtomValue, useSetAtom } from 'jotai';
import { usePostHog } from 'posthog-js/react';
import { userDropdownItems } from '../data/user-dropdown-items';
import '../styles/user-dropdown.scss';

export default function UserDropdown({ setIsOpen }) {
    const navigate = useNavigate();
    const user = useAtomValue(userAtom);
    const setAuth = useSetAtom(authAtom);
    const setUser = useSetAtom(userAtom);
    const posthog = usePostHog();

    return (
        <div className='user-dropdown'>
            <div className='user-dropdown__profile'>
                <div className='user-dropdown__profile-avatar'>
                    <UserIcon width={34} height={36} />
                </div>
                <div className='user-dropdown__profile-info'>
                    <span className='user-dropdown__profile-info-name'>
                        {user.profile.firstName} {user.profile.lastName}
                    </span>
                    <span className='user-dropdown__profile-info-role'>{user.profile.role}</span>
                </div>
            </div>

            <div className='user-dropdown__menu'>
                <ul className='user-dropdown__menu-list'>
                    {userDropdownItems.primaryMenu.map((item) => (
                        <li
                            key={item.label}
                            className='user-dropdown__menu-list-item'
                            onClick={() => {
                                navigate(item.linkTo);
                                setIsOpen(false);
                            }}
                        >
                            <item.icon />
                            <span className='user-dropdown__menu-list-item-label'>{item.label}</span>
                        </li>
                    ))}
                </ul>
                <ul className='user-dropdown__menu-list'>
                    {userDropdownItems.secondaryMenu.map((item) => (
                        <li
                            key={item.label}
                            className='user-dropdown__menu-list-item'
                            onClick={() => {
                                if (item.label === 'Logout') {
                                    handleLogout(setAuth, posthog);
                                } else {
                                    item.onClick();
                                }
                                setIsOpen(false);
                            }}
                        >
                            <item.icon />
                            <span className='user-dropdown__menu-list-item-label'>{item.label}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
