import { ReactComponent as CogIcon } from '@assets/icons/cog.svg';
import { ReactComponent as DashboardIcon } from '@assets/icons/dashboard.svg';
import { ReactComponent as SignOutIcon } from '@assets/icons/sign-out.svg';

export const userDropdownItems = {
    primaryMenu: [
        {
            label: 'Dashboard',
            icon: DashboardIcon,
            linkTo: '/dashboard',
        },
        {
            label: 'Settings',
            icon: CogIcon,
            linkTo: '/settings',
        },
    ],
    secondaryMenu: [
        {
            label: 'Logout',
            icon: SignOutIcon,
        },
    ],
};
