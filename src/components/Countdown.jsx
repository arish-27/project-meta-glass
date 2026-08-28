import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Countdown.css';

gsap.registerPlugin(ScrollTrigger);

// Target: 25 September 2026, 7:00 PM IST (IST = UTC+5:30)
// = 2026-09-25T13:30:00Z
const TARGET_DATE = new Date('2026-09-25T13:30:00Z');

function getTimeLeft() {
    const now = new Date();
    const diff = TARGET_DATE - now;

    if (diff <= 0) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0, ended: true };
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    return { days, hours, minutes, seconds, ended: false };
}

const CountdownUnit = ({ value, label }) => {
    const valStr = String(value).padStart(2, '0');
    return (
        <div className="countdown-unit">
            <div className="countdown-unit__value" aria-label={`${value} ${label}`}>
                {valStr.split('').map((digit, i) => (
                    <span key={i} className="countdown-digit">{digit}</span>
                ))}
            </div>
            <div className="countdown-unit__label text-label">{label}</div>
        </div>
    );
};

const Countdown = () => {
    const [timeLeft, setTimeLeft] = useState(getTimeLeft());
    const sectionRef = useRef(null);
    const contentRef = useRef(null);

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(getTimeLeft());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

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

    return (
        <section id="countdown" className="countdown section" ref={sectionRef}>
            <div className="container">
                <div className="countdown__content" ref={contentRef}>
                    <div className="section-label countdown__label">
                        <span className="text-label">COUNTDOWN</span>
                    </div>

                    {timeLeft.ended ? (
                        <div className="countdown__ended">
                            <h2 className="text-display gradient-text-blue">THE FUTURE HAS ARRIVED.</h2>
                            <p className="text-subheading">Vision One is here. See beyond reality.</p>
                        </div>
                    ) : (
                        <>
                            <h2 className="text-display-sm countdown__heading">
                                THE REVEAL BEGINS IN
                            </h2>

                            <div
                                className="countdown__timer"
                                role="timer"
                                aria-live="polite"
                                aria-label={`${timeLeft.days} days, ${timeLeft.hours} hours, ${timeLeft.minutes} minutes, ${timeLeft.seconds} seconds remaining`}
                            >
                                <CountdownUnit value={timeLeft.days} label="DAYS" />
                                <div className="countdown-separator" aria-hidden="true">:</div>
                                <CountdownUnit value={timeLeft.hours} label="HOURS" />
                                <div className="countdown-separator" aria-hidden="true">:</div>
                                <CountdownUnit value={timeLeft.minutes} label="MINUTES" />
                                <div className="countdown-separator" aria-hidden="true">:</div>
                                <CountdownUnit value={timeLeft.seconds} label="SECONDS" />
                            </div>

                            <p className="countdown__date text-label">
                                25 SEPTEMBER 2026 • 7:00 PM IST • GLOBAL ONLINE REVEAL
                            </p>
                        </>
                    )}
                </div>
            </div>

            {/* Bottom decorative line */}
            <div className="countdown__bottom-line">
                <div className="countdown__bottom-line-inner"></div>
            </div>
        </section>
    );
};

export default Countdown;
