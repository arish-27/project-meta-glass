import React from 'react';
import { ArrowUp, ShieldCheck } from 'lucide-react';
import { soundManager } from '../utils/sound';
import './Footer.css';

const Footer = () => {
    const scrollToTop = () => {
        soundManager.playClick();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleNavClick = (e, href) => {
        e.preventDefault();
        soundManager.playClick();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <footer id="footer" className="footer">
            <div className="container">
                {/* Top footer row */}
                <div className="footer__top">
                    <div className="footer__brand">
                        <div className="footer__logo">
                            <span className="footer__logo-brand">GOOGLE × SAMSUNG</span>
                            <span className="footer__logo-product">VISION ONE</span>
                        </div>
                        <p className="footer__tagline">
                            SEE BEYOND REALITY.
                        </p>
                        <div className="footer__badge">
                            <ShieldCheck size={14} />
                            <span>EDUCATIONAL CONCEPT PROJECT</span>
                        </div>
                    </div>

                    <div className="footer__links-grid">
                        <div className="footer__col">
                            <span className="footer__col-title text-label">EXPLORE</span>
                            <ul className="footer__list">
                                <li><a href="#hero" onClick={(e) => handleNavClick(e, '#hero')}>Overview</a></li>
                                <li><a href="#product-reveal" onClick={(e) => handleNavClick(e, '#product-reveal')}>Product Reveal</a></li>
                                <li><a href="#features" onClick={(e) => handleNavClick(e, '#features')}>Hardware Features</a></li>
                                <li><a href="#specifications" onClick={(e) => handleNavClick(e, '#specifications')}>Specifications</a></li>
                                <li><a href="#gallery" onClick={(e) => handleNavClick(e, '#gallery')}>Product Gallery</a></li>
                            </ul>
                        </div>

                        <div className="footer__col">
                            <span className="footer__col-title text-label">INTELLIGENCE</span>
                            <ul className="footer__list">
                                <li><a href="#technology" onClick={(e) => handleNavClick(e, '#technology')}>Core Technology</a></li>
                                <li><a href="#ai-experience" onClick={(e) => handleNavClick(e, '#ai-experience')}>AI Experience</a></li>
                                <li><a href="#use-cases" onClick={(e) => handleNavClick(e, '#use-cases')}>Everyday Use Cases</a></li>
                                <li><a href="#demo" onClick={(e) => handleNavClick(e, '#demo')}>Interactive Demo</a></li>
                                <li><a href="#collaboration" onClick={(e) => handleNavClick(e, '#collaboration')}>Collaboration</a></li>
                            </ul>
                        </div>

                        <div className="footer__col">
                            <span className="footer__col-title text-label">LAUNCH</span>
                            <ul className="footer__list">
                                <li><a href="#launch-event" onClick={(e) => handleNavClick(e, '#launch-event')}>Global Reveal Event</a></li>
                                <li><a href="#countdown" onClick={(e) => handleNavClick(e, '#countdown')}>Live Countdown</a></li>
                                <li><a href="#early-access" onClick={(e) => handleNavClick(e, '#early-access')}>Early Access List</a></li>
                                <li><a href="#faq" onClick={(e) => handleNavClick(e, '#faq')}>Frequently Asked Questions</a></li>
                                <li><a href="#newsletter" onClick={(e) => handleNavClick(e, '#newsletter')}>Newsletter Dispatch</a></li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Mandatory Disclaimer Box */}
                <div className="footer__disclaimer-box">
                    <div className="footer__disclaimer-tag text-label">IMPORTANT DISCLAIMER</div>
                    <p className="footer__disclaimer-text">
                        Google × Samsung Vision One is a fictional concept created for educational and web-development purposes. This website is not affiliated with, endorsed by, or an official product announcement from Google or Samsung. All logos, trademarks, and brand names are the property of their respective owners.
                    </p>
                </div>

                {/* Bottom row */}
                <div className="footer__bottom">
                    <div className="footer__copyright text-label">
                        © 2026 GOOGLE × SAMSUNG VISION ONE • FICTIONAL CONCEPT PROJECT
                    </div>

                    <button
                        className="footer__back-to-top"
                        onClick={scrollToTop}
                        aria-label="Scroll back to top"
                    >
                        <span className="text-label">BACK TO TOP</span>
                        <ArrowUp size={16} />
                    </button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
