import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Collaboration.css';

gsap.registerPlugin(ScrollTrigger);

const Collaboration = () => {
    const sectionRef = useRef(null);
    const leftRef = useRef(null);
    const centerRef = useRef(null);
    const rightRef = useRef(null);
    const lineLeftRef = useRef(null);
    const lineRightRef = useRef(null);

    useEffect(() => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(centerRef.current,
                { opacity: 0, scale: 0.8 },
                {
                    opacity: 1, scale: 1, duration: 1.2, ease: 'back.out(1.5)',
                    scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' }
                }
            );
            gsap.fromTo(leftRef.current,
                { opacity: 0, x: -60 },
                {
                    opacity: 1, x: 0, duration: 1, ease: 'power3.out', delay: 0.2,
                    scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' }
                }
            );
            gsap.fromTo(rightRef.current,
                { opacity: 0, x: 60 },
                {
                    opacity: 1, x: 0, duration: 1, ease: 'power3.out', delay: 0.2,
                    scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' }
                }
            );
            gsap.fromTo([lineLeftRef.current, lineRightRef.current],
                { scaleX: 0 },
                {
                    scaleX: 1, duration: 0.8, ease: 'power3.out', delay: 0.6,
                    scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' }
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="collaboration" className="collaboration section" ref={sectionRef}>
            {/* Background */}
            <div className="collaboration__bg">
                <div className="collab-bg-glow collab-bg-glow--left"></div>
                <div className="collab-bg-glow collab-bg-glow--right"></div>
            </div>

            <div className="container">
                {/* Header */}
                <div className="collaboration__header">
                    <div className="collab-fictional-badge">FICTIONAL CONCEPT</div>
                    <h2 className="text-display collaboration__heading">
                        TWO GIANTS.<br />ONE VISION.
                    </h2>
                    <p className="text-subheading collaboration__sub">
                        Google intelligence meets Samsung engineering to create a new way of experiencing the world.
                    </p>
                </div>

                {/* Partnership layout */}
                <div className="collaboration__diagram">
                    {/* Google side */}
                    <div className="collab-side collab-side--left" ref={leftRef}>
                        <div className="collab-brand">
                            <span className="collab-brand-name collab-brand-name--google">GOOGLE</span>
                            <span className="collab-brand-role">SOFTWARE + AI</span>
                        </div>
                        <ul className="collab-list">
                            <li>Google AI</li>
                            <li>Google Maps</li>
                            <li>Google Translate</li>
                            <li>Android ecosystem</li>
                            <li>Cloud technology</li>
                        </ul>
                    </div>

                    {/* Connector line left */}
                    <div className="collab-line collab-line--left" ref={lineLeftRef}></div>

                    {/* Center mark */}
                    <div className="collab-center" ref={centerRef}>
                        <div className="collab-center__ring"></div>
                        <div className="collab-center__ring collab-center__ring--2"></div>
                        <div className="collab-center__core">
                            <span className="collab-brand-name--google collab-center-g">G</span>
                            <span className="collab-center-x">×</span>
                            <span className="collab-center-s">S</span>
                        </div>
                        <div className="collab-center__product-name">VISION ONE</div>
                    </div>

                    {/* Connector line right */}
                    <div className="collab-line collab-line--right" ref={lineRightRef}></div>

                    {/* Samsung side */}
                    <div className="collab-side collab-side--right" ref={rightRef}>
                        <div className="collab-brand">
                            <span className="collab-brand-name collab-brand-name--samsung">SAMSUNG</span>
                            <span className="collab-brand-role">HARDWARE + ENGINEERING</span>
                        </div>
                        <ul className="collab-list">
                            <li>Display technology</li>
                            <li>Sensors</li>
                            <li>Audio</li>
                            <li>Device engineering</li>
                            <li>Hardware design</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Collaboration;
