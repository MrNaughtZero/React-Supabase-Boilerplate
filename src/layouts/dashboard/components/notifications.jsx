import { useEffect, useRef, useState } from 'react';
import { ReactComponent as BellIcon } from '@assets/icons/bell.svg';
import { friendlyDate } from '@helpers/dates';
import { usePostHog } from 'posthog-js/react';
import { markAllNotificationsAsRead, setupNotificationsRealtime } from '../helpers/notifications';
import '../styles/notifications.scss';

export default function Notifications() {
    const [notifications, setNotifications] = useState([]);
    const [isOpen, setIsOpen] = useState(false);
    const cleanupRef = useRef(null);
    const posthog = usePostHog();

    useEffect(() => {
        const setupSubscription = async () => {
            if (cleanupRef.current) {
                cleanupRef.current();
            }

            const cleanup = await setupNotificationsRealtime(setNotifications, posthog);
            cleanupRef.current = cleanup;
        };

        setupSubscription();

        return () => {
            if (cleanupRef.current) {
                cleanupRef.current();
                cleanupRef.current = null;
            }
        };
    }, []);

    const handleClick = (event) => {
        setIsOpen(!isOpen);
        event.stopPropagation();
    };

    const handleClickOutside = (event) => {
        if (event.target.closest('.notifications')) return;
        setIsOpen(false);
    };

    const handleMarkAllAsRead = async (posthog) => {
        await markAllNotificationsAsRead(posthog);
    };

    useEffect(() => {
        document.addEventListener('click', handleClickOutside);
        return () => {
            document.removeEventListener('click', handleClickOutside);
        };
    }, []);

    return (
        <div className='notifications' onClick={handleClick}>
            <BellIcon width={20} height={20} onClick={handleClick} />
            {notifications.some((n) => n.status === 'unread') && <div className='notifications__badge'></div>}
            {isOpen && (
                <div className='notifications__dropdown'>
                    <div className='notifications__dropdown-header'>
                        <div className='notifications__dropdown-header-left'>
                            <h3>Notifications</h3>
                            {notifications.some((n) => n.status === 'unread') && (
                                <span className='notifications__dropdown-header-left-badge'>
                                    {notifications.filter((n) => n.status === 'unread').length}
                                </span>
                            )}
                        </div>

                        {notifications.some((n) => n.status === 'unread') && (
                            <div className='notifications__dropdown-header-right'>
                                <button
                                    className='notifications__dropdown-header-right-button'
                                    onClick={() => handleMarkAllAsRead(posthog)}
                                >
                                    <span>Mark all as read</span>
                                </button>
                            </div>
                        )}
                    </div>

                    <div className='notifications__dropdown-body'>
                        {notifications.map((notification) => (
                            <div
                                key={notification.id}
                                className={`notifications__dropdown-body-item ${
                                    notification.status === 'unread' ? 'notifications__dropdown-body-item--unread' : ''
                                }`}
                            >
                                <h4>{notification.message}</h4>
                                <span className='notifications__dropdown-body-item-created-at'>
                                    {friendlyDate(notification.created_at)}
                                </span>
                            </div>
                        ))}

                        {notifications.length === 0 && (
                            <div className='notifications__dropdown-body-empty'>You have no notifications</div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
