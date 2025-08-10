import { ReactComponent as BellIcon } from '@assets/icons/bell.svg';
import { ReactComponent as DashboardIcon } from '@assets/icons/dashboard.svg';

export const getNavigationLists = (userRole) => {
    const baseNavigation = {
        menuOne: [
            {
                label: 'Dashboard',
                icon: DashboardIcon,
                linkTo: '/',
            },
        ],
    };

    if (userRole === 'admin') {
        baseNavigation.menuOne.push({
            label: 'Users',
            icon: BellIcon,
            linkTo: '/admin/users',
        });
    }

    return baseNavigation;
};

export const navigationLists = getNavigationLists();
