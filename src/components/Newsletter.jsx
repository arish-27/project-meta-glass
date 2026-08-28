import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Check, ArrowRight } from 'lucide-react';
import { soundManager } from '../utils/sound';
import './Newsletter.css';

gsap.registerPlugin(ScrollTrigger);

const Newsletter = () => {
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const sectionRef = useRef(null);
    const contentRef = useRef(null);

    useEffect(() => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(contentRef.current,
                { opacity: 0, y: 40 },
                {
                    opacity: 1, y: 0, duration: 1, ease: 'power3.out',
                    scrollTrigger: { trigger: contentRef.current, start: 'top 80%' }
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        soundManager.playClick();

        if (!email.trim()) {
            setError('Please enter your email address');
            return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setError('Please enter a valid email address');
            return;
        }

        setError('');
        setSubmitted(true);
        soundManager.playChime(750, 0.25);
    };

    return (
        <section id="newsletter" className="newsletter section" ref={sectionRef}>
            <div className="newsletter__bg">
                <div className="newsletter-bg-glow"></div>
            </div>

            <div className="container">
                <div className="newsletter__content" ref={contentRef}>
                    <div className="section-label newsletter__label">
                        <span className="text-label">DISPATCH</span>
                    </div>

                    <h2 className="text-display newsletter__heading">
                        STAY AHEAD OF<br />THE FUTURE
                    </h2>

                    <p className="text-subheading newsletter__sub">
                        Get curated updates on Vision One development milestones, hardware releases, developer SDK announcements, and keynote broadcasts.
                    </p>

                    {submitted ? (
                        <div className="newsletter__success" role="status" aria-live="polite">
                            <div className="newsletter-success__icon">
                                <Check size={28} />
                            </div>
                            <div className="newsletter-success__text">
                                <h3 className="newsletter-success__title">YOU'RE ON THE LIST</h3>
                                <p className="newsletter-success__desc text-body">
                                    Thank you for subscribing to Vision One dispatches. Fictional concept updates will not generate spam.
                                </p>
                            </div>
                        </div>
                    ) : (
                        <form className="newsletter__form" onSubmit={handleSubmit} noValidate>
                            <div className="newsletter__input-group">
                                <Mail size={18} className="newsletter__input-icon" />
                                <input
                                    type="email"
                                    className={`newsletter__input ${error ? 'newsletter__input--error' : ''}`}
                                    placeholder="Enter your email address"
                                    value={email}
                                    onChange={(e) => {
                                        setEmail(e.target.value);
                                        if (error) setError('');
                                    }}
                                    aria-label="Email address for updates"
                                    autoComplete="email"
                                />
                                <button type="submit" className="btn btn-primary newsletter__submit">
                                    SUBSCRIBE
                                    <ArrowRight size={15} />
                                </button>
                            </div>
                            {error && <span className="newsletter__error" role="alert">{error}</span>}
                            <p className="newsletter__disclaimer text-label">
                                ZERO SPAM • UNSUBSCRIBE AT ANY TIME • EDUCATIONAL CONCEPT
                            </p>
                        </form>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Newsletter;
