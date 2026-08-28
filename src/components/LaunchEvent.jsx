import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, Globe, Clock } from 'lucide-react';
import './LaunchEvent.css';

gsap.registerPlugin(ScrollTrigger);

const LaunchEvent = () => {
    const sectionRef = useRef(null);
    const contentRef = useRef(null);

    useEffect(() => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(contentRef.current,
                { opacity: 0, y: 60 },
                {
                    opacity: 1, y: 0, duration: 1.2, ease: 'power3.out',
                    scrollTrigger: { trigger: contentRef.current, start: 'top 80%' }
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const handleAddToCalendar = () => {
        // Google Calendar link for the fictional event
        const title = encodeURIComponent('Vision One — The Reveal');
        const details = encodeURIComponent('Join the Vision One global online reveal event. Fictional concept event.');
        const dates = '20260925T133000Z/20260925T153000Z'; // 7PM IST = 1:30PM UTC
        const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&dates=${dates}`;
        window.open(url, '_blank', 'noopener,noreferrer');
    };

    const handleRegister = () => {
        const el = document.getElementById('early-access');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="launch-event" className="launch-event section" ref={sectionRef}>
            {/* Cinematic background */}
            <div className="launch-event__bg">
                <div className="launch-bg-glow"></div>
                <div className="launch-bg-grid"></div>
                <div className="launch-bg-vignette"></div>
            </div>

            <div className="container">
                <div className="launch-event__content" ref={contentRef}>
                    <div className="launch-event__eyebrow">
                        <div className="section-label">
                            <span className="text-label">THE REVEAL</span>
                        </div>
                    </div>

                    <h2 className="text-display launch-event__heading">
                        VISION ONE<br /><span className="launch-event__heading-accent">THE REVEAL</span>
                    </h2>

                    <p className="text-subheading launch-event__sub">
                        Join us for the first look at a new era of intelligent augmented reality. A global event, for everyone.
                    </p>

                    {/* Event details */}
                    <div className="launch-event__details">
                        <div className="launch-detail">
                            <Calendar size={18} className="launch-detail__icon" />
                            <div>
                                <div className="launch-detail__label text-label">DATE</div>
                                <div className="launch-detail__value">25 SEPTEMBER 2026</div>
                            </div>
                        </div>
                        <div className="launch-detail__divider"></div>
                        <div className="launch-detail">
                            <Clock size={18} className="launch-detail__icon" />
                            <div>
                                <div className="launch-detail__label text-label">TIME</div>
                                <div className="launch-detail__value">7:00 PM IST</div>
                            </div>
                        </div>
                        <div className="launch-detail__divider"></div>
                        <div className="launch-detail">
                            <Globe size={18} className="launch-detail__icon" />
                            <div>
                                <div className="launch-detail__label text-label">FORMAT</div>
                                <div className="launch-detail__value">GLOBAL ONLINE REVEAL</div>
                            </div>
                        </div>
                    </div>

                    {/* CTA buttons */}
                    <div className="launch-event__ctas">
                        <button className="btn btn-primary" onClick={handleRegister}>
                            REGISTER FOR THE REVEAL
                        </button>
                        <button className="btn btn-outline" onClick={handleAddToCalendar}>
                            <Calendar size={16} />
                            ADD TO CALENDAR
                        </button>
                    </div>

                    {/* Decorative label */}
                    <div className="launch-event__online-badge">
                        <div className="online-badge__dot"></div>
                        ONLINE
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LaunchEvent;
