import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Brain, Eye, Languages, MapPin, Mic, Smartphone } from 'lucide-react';
import './Technology.css';

gsap.registerPlugin(ScrollTrigger);

const techCards = [
    {
        id: 'google-ai',
        icon: Brain,
        title: 'GOOGLE AI',
        description: 'An intelligent assistant that understands context, anticipates needs and learns your preferences over time.',
        accent: 'blue',
    },
    {
        id: 'ar-vision',
        icon: Eye,
        title: 'AR VISION',
        description: 'Digital information integrated naturally into your environment — precise, unobtrusive and always relevant.',
        accent: 'cyan',
    },
    {
        id: 'live-translation',
        icon: Languages,
        title: 'LIVE TRANSLATION',
        description: 'Understand conversations and signs across languages in real time — powered by Google Translate.',
        accent: 'violet',
    },
    {
        id: 'smart-navigation',
        icon: MapPin,
        title: 'SMART NAVIGATION',
        description: 'Google Maps guidance delivered directly into your field of view — without constantly checking your phone.',
        accent: 'blue',
    },
    {
        id: 'voice-interaction',
        icon: Mic,
        title: 'VOICE INTERACTION',
        description: 'Ask questions and control Vision One naturally — your voice is the most intuitive interface.',
        accent: 'cyan',
    },
    {
        id: 'android-connectivity',
        icon: Smartphone,
        title: 'ANDROID CONNECTIVITY',
        description: 'Designed to work seamlessly with your connected Android ecosystem for a unified digital life.',
        accent: 'violet',
    },
];

const Technology = () => {
    const sectionRef = useRef(null);
    const headerRef = useRef(null);
    const cardsRef = useRef([]);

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

            cardsRef.current.forEach((card, i) => {
                if (!card) return;
                gsap.fromTo(card,
                    { opacity: 0, y: 50 },
                    {
                        opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
                        delay: (i % 3) * 0.12,
                        scrollTrigger: { trigger: card, start: 'top 85%' }
                    }
                );
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="technology" className="technology section" ref={sectionRef}>
            <div className="container">
                <div className="technology__header" ref={headerRef}>
                    <div className="section-label">
                        <span className="text-label">INTELLIGENCE</span>
                    </div>
                    <h2 className="text-display">INTELLIGENCE<br />AT A GLANCE</h2>
                    <p className="text-subheading technology__sub">
                        Six powerful technologies, working in concert to give you a smarter perspective on the world.
                    </p>
                </div>

                <div className="technology__grid">
                    {techCards.map((card, i) => {
                        const Icon = card.icon;
                        return (
                            <div
                                key={card.id}
                                className={`tech-card tech-card--${card.accent}`}
                                ref={el => cardsRef.current[i] = el}
                            >
                                <div className="tech-card__icon-wrapper">
                                    <Icon size={24} className="tech-card__icon" />
                                </div>
                                <h3 className="tech-card__title">{card.title}</h3>
                                <p className="tech-card__desc text-body">{card.description}</p>
                                <div className="tech-card__glow"></div>
                                <div className="tech-card__border-top"></div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Technology;
