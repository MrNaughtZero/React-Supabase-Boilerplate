import { ReactComponent as DashboardIcon } from '@assets/icons/dashboard.svg';

export const navigationLists = {
    menuOne: {
        label: 'User',
        items: [
            {
                label: 'General',
                icon: DashboardIcon,
                linkTo: '/settings/general',
            },
            {
                label: 'Security',
                icon: DashboardIcon,
                linkTo: '/settings/security',
            },
        ],
    },
};
