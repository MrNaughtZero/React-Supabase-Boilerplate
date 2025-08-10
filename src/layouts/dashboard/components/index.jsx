import { useEffect, useRef, useState } from 'react';
import { isMenuMinimizedAtom } from '@atoms/index';
import { useAtomValue } from 'jotai';
import Header from './header';
import Sidebar from './sidebar';
import { Breadcrumb } from '@components/breadcrumb';
import '../styles/index.scss';

export default function DashboardLayout({ children, title = 'Dashboard', breadcrumbItems = [] }) {
    const isMenuMinimized = useAtomValue(isMenuMinimizedAtom);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const sidebarRef = useRef(null);

    useEffect(() => {
        const siteName = import.meta.env.VITE_SITE_NAME || 'Site';
        document.title = `${title} | ${siteName}`;
    }, [title]);

    useEffect(() => {
        const handleMobileMenuToggle = (event) => {
            if (event.detail && typeof event.detail.isOpen === 'boolean') {
                setIsMobileMenuOpen(event.detail.isOpen);
            }
        };

        window.addEventListener('mobileMenuToggle', handleMobileMenuToggle);
        return () => window.removeEventListener('mobileMenuToggle', handleMobileMenuToggle);
    }, []);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (isMobileMenuOpen && sidebarRef.current && !sidebarRef.current.contains(event.target)) {
                setIsMobileMenuOpen(false);
                window.dispatchEvent(new CustomEvent('mobileMenuToggle', { detail: { isOpen: false } }));
            }
        };

        if (isMobileMenuOpen) {
            document.addEventListener('mousedown', handleClickOutside);
            return () => document.removeEventListener('mousedown', handleClickOutside);
        }
    }, [isMobileMenuOpen]);

    return (
        <div className='dashboard-layout'>
            <Header />
            <div className='dashboard-layout__content'>
                <div
                    className={`dashboard-layout__content-left ${
                        isMenuMinimized ? 'dashboard-layout__content-left--minimized' : ''
                    } ${isMobileMenuOpen ? 'dashboard-layout__content-left--mobile-open' : ''}`}
                    ref={sidebarRef}
                >
                    <Sidebar />
                </div>
                <div
                    className={`dashboard-layout__content-right ${
                        isMenuMinimized ? 'dashboard-layout__content-right--minimized' : ''
                    }`}
                >
                    <div className='dashboard-layout__content-right-inner'>
                        <Breadcrumb items={breadcrumbItems} />
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}
