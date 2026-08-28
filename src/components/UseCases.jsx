import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './UseCases.css';

gsap.registerPlugin(ScrollTrigger);

const useCases = [
    {
        id: 'travel',
        number: '01',
        title: 'TRAVEL',
        description: 'Real-time translation and navigation overlay keeps you oriented in any city, in any language.',
        tags: ['Translation', 'Navigation', 'Maps'],
        accent: 'blue',
    },
    {
        id: 'work',
        number: '02',
        title: 'WORK',
        description: 'Live captions for meetings, hands-free notifications, and instant access to information without breaking your flow.',
        tags: ['Captions', 'Notifications', 'Productivity'],
        accent: 'cyan',
    },
    {
        id: 'education',
        number: '03',
        title: 'EDUCATION',
        description: 'AI-powered contextual information overlaid on the world around you — learn by seeing, hearing and experiencing.',
        tags: ['AI Assist', 'Context Info', 'Learning'],
        accent: 'violet',
    },
    {
        id: 'entertainment',
        number: '04',
        title: 'ENTERTAINMENT',
        description: 'Spatial audio and immersive AR elements transform everyday spaces into experiences.',
        tags: ['Spatial Audio', 'Immersive AR', 'Music'],
        accent: 'blue',
    },
    {
        id: 'everyday',
        number: '05',
        title: 'EVERYDAY LIFE',
        description: 'Reminders, messages and hands-free assistance — intelligence that keeps up with your life.',
        tags: ['Reminders', 'Messages', 'Hands-Free'],
        accent: 'cyan',
    },
];

const UseCases = () => {
    const sectionRef = useRef(null);
    const headerRef = useRef(null);
    const trackRef = useRef(null);

    useEffect(() => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(headerRef.current,
                { opacity: 0, y: 40 },
                {
                    opacity: 1, y: 0, duration: 1, ease: 'power3.out',
                    scrollTrigger: { trigger: headerRef.current, start: 'top 80%' }
                }
            );

            // Horizontal scroll on desktop
            const cards = trackRef.current?.querySelectorAll('.usecase-card');
            if (cards && window.innerWidth > 768) {
                const totalScroll = (cards.length - 2.5) * (340 + 24);
                gsap.to(trackRef.current, {
                    x: -totalScroll,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 30%',
                        end: `+=${totalScroll * 1.5}`,
                        scrub: 1.5,
                        pin: false,
                    }
                });
            }

            // Individual card reveals
            cards?.forEach((card, i) => {
                gsap.fromTo(card,
                    { opacity: 0, y: 40 },
                    {
                        opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
                        delay: i * 0.08,
                        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' }
                    }
                );
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="use-cases" className="use-cases section" ref={sectionRef}>
            <div className="container">
                <div className="use-cases__header" ref={headerRef}>
                    <div className="section-label">
                        <span className="text-label">EXPERIENCE</span>
                    </div>
                    <h2 className="text-display">BUILT FOR THE<br />WAY YOU LIVE</h2>
                    <p className="text-subheading use-cases__sub">
                        Five dimensions of everyday life — enhanced by Vision One.
                    </p>
                </div>
            </div>

            <div className="use-cases__scroll-container">
                <div className="use-cases__track" ref={trackRef}>
                    {useCases.map((uc) => (
                        <div key={uc.id} className={`usecase-card usecase-card--${uc.accent}`}>
                            <div className="usecase-card__number">{uc.number}</div>
                            <h3 className="usecase-card__title">{uc.title}</h3>
                            <p className="usecase-card__desc">{uc.description}</p>
                            <div className="usecase-card__tags">
                                {uc.tags.map(tag => (
                                    <span key={tag} className="usecase-tag">{tag}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default UseCases;
