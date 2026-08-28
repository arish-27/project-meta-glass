import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Specifications.css';

gsap.registerPlugin(ScrollTrigger);

const specs = [
    { label: 'DISPLAY', value: 'AR Micro Display', sub: 'Precision waveguide optics' },
    { label: 'AI', value: 'Google AI', sub: 'On-device + cloud processing' },
    { label: 'CONNECTIVITY', value: 'Wi-Fi 6E + BT 5.3', sub: 'Low-latency multiband' },
    { label: 'AUDIO', value: 'Spatial Audio', sub: 'Directional beam speakers' },
    { label: 'CONTROLS', value: 'Voice + Touch + Gesture', sub: 'Tri-modal input system' },
    { label: 'NAVIGATION', value: 'Google Maps', sub: 'AR overlay guidance' },
    { label: 'TRANSLATION', value: 'Real-Time AI', sub: 'Google Translate integration' },
    { label: 'ECOSYSTEM', value: 'Android', sub: 'Seamless device pairing' },
    { label: 'CHARGING', value: 'USB-C', sub: '30 min fast charge' },
    { label: 'DESIGN', value: 'Lightweight Frame', sub: '38g premium materials' },
];

const Specifications = () => {
    const sectionRef = useRef(null);
    const headerRef = useRef(null);
    const gridRef = useRef(null);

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

            const cards = gridRef.current?.querySelectorAll('.spec-card');
            cards?.forEach((card, i) => {
                gsap.fromTo(card,
                    { opacity: 0, y: 30 },
                    {
                        opacity: 1, y: 0, duration: 0.6, ease: 'power3.out',
                        delay: (i % 5) * 0.08,
                        scrollTrigger: { trigger: gridRef.current, start: 'top 80%' }
                    }
                );
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="specifications" className="specifications section" ref={sectionRef}>
            <div className="container">
                <div className="specifications__header" ref={headerRef}>
                    <div className="section-label">
                        <span className="text-label">SPECIFICATIONS</span>
                    </div>
                    <h2 className="text-display">ENGINEERED<br />FOR TOMORROW</h2>
                    <p className="text-subheading specifications__sub">
                        Every component chosen to deliver intelligence, comfort and seamless connectivity.
                    </p>
                </div>

                <div className="specifications__grid" ref={gridRef}>
                    {specs.map((spec) => (
                        <div key={spec.label} className="spec-card">
                            <div className="spec-card__label text-label">{spec.label}</div>
                            <div className="spec-card__value">{spec.value}</div>
                            <div className="spec-card__sub">{spec.sub}</div>
                        </div>
                    ))}
                </div>

                <p className="specifications__disclaimer text-label">
                    * Concept specifications — final specifications may vary.
                </p>
            </div>
        </section>
    );
};

export default Specifications;
