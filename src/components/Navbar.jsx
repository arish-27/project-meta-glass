import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Volume2, VolumeX } from 'lucide-react';
import { soundManager } from '../utils/sound';
import './Navbar.css';

const navLinks = [
    { label: 'Overview', href: '#hero' },
    { label: 'Reveal', href: '#product-reveal' },
    { label: 'Features', href: '#features' },
    { label: 'Technology', href: '#technology' },
    { label: 'AI', href: '#ai-experience' },
    { label: 'Collab', href: '#collaboration' },
    { label: 'Specs', href: '#specifications' },
    { label: 'Event', href: '#launch-event' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'FAQ', href: '#faq' },
];

const Navbar = ({ soundEnabled, onToggleSound }) => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('');
    const navRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 60);

            // Active section detection
            const sectionIds = navLinks.map(l => l.href.replace('#', ''));
            let current = '';
            for (const id of sectionIds) {
                const el = document.getElementById(id);
                if (el) {
                    const rect = el.getBoundingClientRect();
                    if (rect.top <= 160 && rect.bottom >= 100) {
                        current = id;
                    }
                }
            }
            if (current) {
                setActiveSection(current);
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close menu on escape
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape' && menuOpen) setMenuOpen(false);
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [menuOpen]);

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        document.body.style.overflow = menuOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [menuOpen]);

    const handleNavClick = (e, href) => {
        e.preventDefault();
        soundManager.playClick();
        setMenuOpen(false);
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    const handlePreBook = (e) => {
        e.preventDefault();
        soundManager.playClick();
        setMenuOpen(false);
        const el = document.getElementById('early-access');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const handleSoundClick = () => {
        if (onToggleSound) {
            onToggleSound();
        } else {
            soundManager.toggle();
        }
    };

    return (
        <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} ref={navRef}>
            <div className="navbar__inner">
                {/* Logo */}
                <a href="#hero" className="navbar__logo" onClick={(e) => handleNavClick(e, '#hero')} aria-label="Vision One Home">
                    <span className="navbar__logo-brand">GOOGLE × SAMSUNG</span>
                    <span className="navbar__logo-product">VISION ONE</span>
                </a>

                {/* Desktop Nav */}
                <nav className="navbar__nav" aria-label="Main navigation">
                    {navLinks.map(link => (
                        <a
                            key={link.href}
                            href={link.href}
                            className={`navbar__link ${activeSection === link.href.replace('#', '') ? 'navbar__link--active' : ''}`}
                            onClick={(e) => handleNavClick(e, link.href)}
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>

                {/* Actions */}
                <div className="navbar__actions">
                    {/* Sound toggle */}
                    <button
                        className={`navbar__sound-btn ${soundEnabled ? 'navbar__sound-btn--active' : ''}`}
                        onClick={handleSoundClick}
                        aria-label={soundEnabled ? 'Disable ambient sound' : 'Enable ambient sound'}
                        title={soundEnabled ? 'Sound On' : 'Sound Off'}
                    >
                        {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
                        <span className="navbar__sound-text">{soundEnabled ? 'SOUND ON' : 'SOUND OFF'}</span>
                    </button>

                    <button className="navbar__cta btn btn-primary" onClick={handlePreBook}>
                        PRE-BOOK
                    </button>

                    {/* Hamburger */}
                    <button
                        className="navbar__hamburger"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={menuOpen}
                    >
                        {menuOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`navbar__mobile ${menuOpen ? 'navbar__mobile--open' : ''}`} aria-hidden={!menuOpen}>
                <nav aria-label="Mobile navigation">
                    {navLinks.map((link, i) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="navbar__mobile-link"
                            style={{ transitionDelay: menuOpen ? `${i * 0.04}s` : '0s' }}
                            onClick={(e) => handleNavClick(e, link.href)}
                            tabIndex={menuOpen ? 0 : -1}
                        >
                            {link.label}
                        </a>
                    ))}

                    <div className="navbar__mobile-actions">
                        <button
                            className={`navbar__sound-btn navbar__sound-btn--mobile ${soundEnabled ? 'navbar__sound-btn--active' : ''}`}
                            onClick={handleSoundClick}
                            tabIndex={menuOpen ? 0 : -1}
                        >
                            {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
                            <span>{soundEnabled ? 'SOUND: ON' : 'SOUND: OFF'}</span>
                        </button>

                        <button className="btn btn-primary navbar__mobile-cta" onClick={handlePreBook} tabIndex={menuOpen ? 0 : -1}>
                            PRE-BOOK NOW
                        </button>
                    </div>
                </nav>
            </div>
        </header>
    );
};

export default Navbar;
