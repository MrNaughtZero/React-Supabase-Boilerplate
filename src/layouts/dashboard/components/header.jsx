import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ReactComponent as BarsIcon } from '@assets/icons/bars.svg';
import { ReactComponent as CloseIcon } from '@assets/icons/close.svg';
import { ReactComponent as MinimizeIcon } from '@assets/icons/minimize.svg';
import Logo from '@assets/images/logo.png';
import LogoSingle from '@assets/images/logo-single.png';
import { isMenuMinimizedAtom } from '@atoms/index';
import { setLocalStorageBoolean } from '@helpers/storage';
import { useAtom } from 'jotai';
import { usePostHog } from 'posthog-js/react';
import Notifications from './notifications';
import User from './user';
import UserDropdown from './user-dropdown';
import '../styles/header.scss';

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();
    const headerRef = useRef(null);
    const [isMenuMinimized, setIsMenuMinimized] = useAtom(isMenuMinimizedAtom);
    const [isMobileScreen, setIsMobileScreen] = useState(() => window.innerWidth < 768);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const posthog = usePostHog();

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (headerRef.current && !headerRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
            return () => {
                document.removeEventListener('mousedown', handleClickOutside);
            };
        }
    }, [isOpen]);

    useEffect(() => {
        setLocalStorageBoolean('isMenuMinimized', isMenuMinimized, posthog);
    }, [isMenuMinimized]);

    useEffect(() => {
        const handleResize = () => {
            setIsMobileScreen(window.innerWidth < 768);
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        const handleMobileMenuToggle = (event) => {
            if (event.detail && typeof event.detail.isOpen === 'boolean') {
                setIsMobileMenuOpen(event.detail.isOpen);
            }
        };

        window.addEventListener('mobileMenuToggle', handleMobileMenuToggle);
        return () => window.removeEventListener('mobileMenuToggle', handleMobileMenuToggle);
    }, []);

    const shouldShowMinimizedLogo = isMenuMinimized && !isMobileScreen;

    const handleBarsClick = () => {
        if (isMobileScreen) {
            const newState = !isMobileMenuOpen;
            setIsMobileMenuOpen(newState);
            window.dispatchEvent(new CustomEvent('mobileMenuToggle', { detail: { isOpen: newState } }));
        } else {
            setIsMenuMinimized(!isMenuMinimized);
        }
    };

    return (
        <div
            className={`dashboard-header ${isMenuMinimized ? 'dashboard-header--minimized' : ''} ${
                isMobileMenuOpen ? 'dashboard-header--mobile-open' : ''
            }`}
            ref={headerRef}
        >
            <div className='dashboard-header__left'>
                {isMobileScreen ? (
                    isMobileMenuOpen ? (
                        <CloseIcon
                            className='dashboard-header__left-bars'
                            height={24}
                            width={24}
                            onClick={handleBarsClick}
                        />
                    ) : (
                        <BarsIcon
                            className='dashboard-header__left-bars'
                            height={24}
                            width={24}
                            onClick={handleBarsClick}
                        />
                    )
                ) : (
                    <BarsIcon
                        className='dashboard-header__left-bars'
                        height={24}
                        width={24}
                        onClick={handleBarsClick}
                    />
                )}
                <div className='dashboard-header__left-branding' onClick={() => navigate('/')}>
                    <img
                        src={LogoSingle}
                        alt='Logo'
                        width={100}
                        className={`dashboard-header__left-branding-logo ${
                            shouldShowMinimizedLogo ? 'dashboard-header__left-branding-logo--visible' : ''
                        }`}
                    />
                    <img
                        src={Logo}
                        alt='Logo'
                        width={100}
                        className={`dashboard-header__left-branding-logo ${
                            !shouldShowMinimizedLogo ? 'dashboard-header__left-branding-logo--visible' : ''
                        }`}
                    />
                    {!isMenuMinimized && (
                        <div className='dashboard-header__left-branding-minimize-container'>
                            <MinimizeIcon
                                className='dashboard-header__left-branding-minimize'
                                height={20}
                                width={20}
                                onClick={() => setIsMenuMinimized(!isMenuMinimized)}
                            />
                        </div>
                    )}
                </div>
            </div>
            <div className='dashboard-header__right'>
                <Notifications />
                <User setIsOpen={setIsOpen} isOpen={isOpen} />
                {isOpen && <UserDropdown setIsOpen={setIsOpen} />}
            </div>
        </div>
    );
}
