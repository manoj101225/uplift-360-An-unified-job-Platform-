import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from 'react-i18next';
import { LogOut, Bell, Languages, Briefcase, FileText, PlusCircle, BarChart2, BookOpen, Home, Users } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const { t, i18n } = useTranslation();
    const location = useLocation();

    const toggleLanguage = () => {
        const langs = ['en', 'hi', 'ta', 'te'];
        const currentIndex = langs.indexOf(i18n.language);
        const nextLang = langs[(currentIndex + 1) % langs.length];
        i18n.changeLanguage(nextLang);
    };

    const getLangLabel = (lang) => {
        const labels = { en: 'EN', hi: 'हिं', ta: 'தமி', te: 'తెలు' };
        return labels[lang] || 'EN';
    };

    // Hide top bar on login/register pages
    if (['/login', '/register'].includes(location.pathname)) return null;

    return (
        <nav className="top-bar">
            {/* Logo */}
            <NavLink to="/" className="top-bar-logo">
                <div className="top-bar-logo-icon">
                    <Briefcase size={18} />
                </div>
                <span className="top-bar-logo-text">Uplift 360</span>
            </NavLink>

            {/* Navigation Links */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <NavLink to="/jobs" className="btn-ghost" style={{
                    fontSize: '0.82rem', fontWeight: 600, borderRadius: 'var(--radius-sm)',
                    color: location.pathname === '/jobs' ? 'var(--primary)' : 'var(--text-muted)',
                    display: 'flex', alignItems: 'center', gap: '0.3rem', padding: '0.45rem 0.65rem'
                }}>
                    <Briefcase size={15} /> {t('nav.jobs') || 'Jobs'}
                </NavLink>

                <NavLink to="/schemes" className="btn-ghost" style={{
                    fontSize: '0.82rem', fontWeight: 600, borderRadius: 'var(--radius-sm)',
                    color: location.pathname === '/schemes' ? 'var(--primary)' : 'var(--text-muted)',
                    display: 'flex', alignItems: 'center', gap: '0.3rem', padding: '0.45rem 0.65rem'
                }}>
                    <FileText size={15} /> {t('nav.schemes') || 'Schemes'}
                </NavLink>

                <NavLink to="/mentors" className="btn-ghost" style={{
                    fontSize: '0.82rem', fontWeight: 600, borderRadius: 'var(--radius-sm)',
                    color: location.pathname.startsWith('/mentors') ? 'var(--primary)' : 'var(--text-muted)',
                    display: 'flex', alignItems: 'center', gap: '0.3rem', padding: '0.45rem 0.65rem'
                }}>
                    <Users size={15} /> Mentors
                </NavLink>

                <NavLink to="/learn" className="btn-ghost" style={{
                    fontSize: '0.82rem', fontWeight: 600, borderRadius: 'var(--radius-sm)',
                    color: location.pathname === '/learn' ? 'var(--primary)' : 'var(--text-muted)',
                    display: 'flex', alignItems: 'center', gap: '0.3rem', padding: '0.45rem 0.65rem'
                }}>
                    <BookOpen size={15} /> {t('nav.learn') || 'Learn'}
                </NavLink>

                {user && (
                    <NavLink to="/dashboard" className="btn-ghost" style={{
                        fontSize: '0.82rem', fontWeight: 600, borderRadius: 'var(--radius-sm)',
                        color: location.pathname === '/dashboard' ? 'var(--primary)' : 'var(--text-muted)',
                        display: 'flex', alignItems: 'center', gap: '0.3rem', padding: '0.45rem 0.65rem'
                    }}>
                        <PlusCircle size={15} /> Post Jobs
                    </NavLink>
                )}
            </div>

            {/* Right Actions */}
            <div className="top-bar-actions">
                <button onClick={toggleLanguage} className="btn-ghost" style={{
                    fontSize: '0.78rem', fontWeight: 700, borderRadius: 'var(--radius-sm)',
                    display: 'flex', alignItems: 'center', gap: '0.25rem', padding: '0.4rem 0.6rem'
                }}>
                    <Languages size={15} /> {getLangLabel(i18n.language)}
                </button>

                {user ? (
                    <>
                        <NavLink to="/applications" style={{ color: 'var(--text-muted)', position: 'relative', display: 'flex', padding: '0.3rem' }}>
                            <Bell size={20} />
                            <span style={{
                                position: 'absolute', top: '0', right: '0',
                                width: '7px', height: '7px', background: 'var(--accent)',
                                borderRadius: '50%', border: '2px solid white'
                            }} />
                        </NavLink>
                        <NavLink to="/profile" style={{ display: 'flex' }}>
                            <div style={{
                                width: '32px', height: '32px', borderRadius: 'var(--radius-md)',
                                background: 'var(--primary)', display: 'flex', alignItems: 'center',
                                justifyContent: 'center', color: 'white', fontSize: '0.75rem', fontWeight: 700
                            }}>
                                {user.username?.charAt(0).toUpperCase() || 'U'}
                            </div>
                        </NavLink>
                        <button onClick={logout} className="btn-ghost" title="Logout" style={{ padding: '0.3rem', display: 'flex' }}>
                            <LogOut size={18} />
                        </button>
                    </>
                ) : (
                    <NavLink to="/login" className="btn btn-primary" style={{ padding: '0.45rem 1rem', fontSize: '0.8rem' }}>
                        Sign In
                    </NavLink>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
