import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './WhatIf.css';

gsap.registerPlugin(ScrollTrigger);

const panels = [
    {
        number: '01',
        title: 'NAVIGATE',
        description: 'Find your way without constantly checking your phone. Vision One overlays turn-by-turn directions directly into your field of view.',
        accent: 'blue',
    },
    {
        number: '02',
        title: 'UNDERSTAND',
        description: 'Break language barriers with real-time translation. Whether a conversation or a sign — Vision One speaks your language.',
        accent: 'cyan',
    },
    {
        number: '03',
        title: 'DISCOVER',
        description: 'Ask your AI assistant about the world around you — and get instant, contextual answers without reaching for a device.',
        subContent: (
            <div className="what-if__ai-response">
                <span className="what-if__ai-label">VISION ONE AI</span>
                <p>"That's the Central Library. Would you like to know more?"</p>
            </div>
        ),
        accent: 'violet',
    },
];

const WhatIf = () => {
    const sectionRef = useRef(null);
    const headingRef = useRef(null);
    const subRef = useRef(null);
    const panelsRef = useRef([]);

    useEffect(() => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(headingRef.current,
                { opacity: 0, y: 50 },
                {
                    opacity: 1, y: 0, duration: 1, ease: 'power3.out',
                    scrollTrigger: { trigger: headingRef.current, start: 'top 80%' }
                }
            );

            gsap.fromTo(subRef.current,
                { opacity: 0, y: 30 },
                {
                    opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.15,
                    scrollTrigger: { trigger: subRef.current, start: 'top 80%' }
                }
            );

            panelsRef.current.forEach((panel, i) => {
                if (!panel) return;
                gsap.fromTo(panel,
                    { opacity: 0, y: 60, scale: 0.96 },
                    {
                        opacity: 1, y: 0, scale: 1, duration: 0.9, ease: 'power3.out', delay: i * 0.1,
                        scrollTrigger: { trigger: panel, start: 'top 82%' }
                    }
                );
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="what-if" className="what-if section" ref={sectionRef}>
            <div className="container">
                <div className="what-if__header">
                    <div className="section-label">
                        <span className="text-label">VISION</span>
                    </div>
                    <h2 className="text-display what-if__heading" ref={headingRef}>
                        WHAT IF YOU<br />COULD SEE MORE?
                    </h2>
                    <p className="text-subheading what-if__sub" ref={subRef}>
                        What if the information you need could appear exactly when you need it?
                    </p>
                </div>

                <div className="what-if__panels">
                    {panels.map((panel, i) => (
                        <div
                            key={panel.number}
                            className={`what-if__panel what-if__panel--${panel.accent}`}
                            ref={el => panelsRef.current[i] = el}
                        >
                            <div className="what-if__panel-number">{panel.number}</div>
                            <div className="what-if__panel-content">
                                <h3 className="what-if__panel-title">{panel.title}</h3>
                                <p className="what-if__panel-desc text-body">{panel.description}</p>
                                {panel.subContent}
                            </div>
                            <div className="what-if__panel-glow"></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhatIf;
