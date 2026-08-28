import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronRight, Sparkles } from 'lucide-react';
import { soundManager } from '../utils/sound';
import './FinalCTA.css';

gsap.registerPlugin(ScrollTrigger);

const FinalCTA = () => {
    const sectionRef = useRef(null);
    const contentRef = useRef(null);

    useEffect(() => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(contentRef.current,
                { opacity: 0, y: 60, scale: 0.96 },
                {
                    opacity: 1, y: 0, scale: 1, duration: 1.2, ease: 'power3.out',
                    scrollTrigger: { trigger: contentRef.current, start: 'top 80%' }
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const handlePreBook = () => {
        soundManager.playClick();
        const el = document.getElementById('early-access');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    const handleExplore = () => {
        soundManager.playClick();
        const el = document.getElementById('product-reveal');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="final-cta" className="final-cta section" ref={sectionRef}>
            <div className="final-cta__bg">
                <div className="final-cta__glow"></div>
                <div className="final-cta__grid"></div>
                <div className="final-cta__ring final-cta__ring--1"></div>
                <div className="final-cta__ring final-cta__ring--2"></div>
            </div>

            <div className="container">
                <div className="final-cta__content" ref={contentRef}>
                    <div className="final-cta__badge">
                        <Sparkles size={14} className="final-cta__badge-icon" />
                        <span className="text-label">SEE BEYOND REALITY</span>
                    </div>

                    <h2 className="text-display-xl final-cta__heading">
                        DON'T JUST WATCH<br />THE FUTURE.<br />
                        <span className="gradient-text-blue">EXPERIENCE IT.</span>
                    </h2>

                    <p className="text-subheading final-cta__sub">
                        THE WORLD IS CHANGING. HOW WILL YOU SEE IT?
                    </p>

                    <div className="final-cta__buttons">
                        <button className="btn btn-glow final-cta__btn" onClick={handlePreBook}>
                            PRE-BOOK VISION ONE
                            <ChevronRight size={16} />
                        </button>
                        <button className="btn btn-outline final-cta__btn" onClick={handleExplore}>
                            EXPLORE REVEAL
                        </button>
                    </div>

                    <div className="final-cta__brand-tag">
                        <span>GOOGLE</span>
                        <span className="final-cta__x">×</span>
                        <span>SAMSUNG</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FinalCTA;
