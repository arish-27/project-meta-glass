import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowDown, ChevronRight } from 'lucide-react';
import './Hero.css';

const Hero = () => {
    const heroRef = useRef(null);
    const labelRef = useRef(null);
    const headingRef = useRef(null);
    const productNameRef = useRef(null);
    const taglineRef = useRef(null);
    const descRef = useRef(null);
    const btnsRef = useRef(null);
    const scrollHintRef = useRef(null);
    const glassesRef = useRef(null);

    useEffect(() => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced) return;

        const tl = gsap.timeline({ delay: 0.2 });

        gsap.set([labelRef.current, headingRef.current, productNameRef.current, taglineRef.current, descRef.current, btnsRef.current, scrollHintRef.current, glassesRef.current], {
            opacity: 0,
            y: 30,
        });

        tl
            .to(labelRef.current, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, 0)
            .to(headingRef.current, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, 0.15)
            .to(productNameRef.current, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }, 0.25)
            .to(taglineRef.current, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, 0.45)
            .to(descRef.current, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, 0.6)
            .to(btnsRef.current, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, 0.75)
            .to(glassesRef.current, { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' }, 0.3)
            .to(scrollHintRef.current, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, 1.2);

        // Subtle floating animation for product visual
        gsap.to(glassesRef.current, {
            y: '-=12',
            duration: 3.5,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: 1.5,
        });

        return () => tl.kill();
    }, []);

    const handlePreBook = () => {
        const el = document.getElementById('early-access');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    const handleExplore = () => {
        const el = document.getElementById('product-reveal');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    const handleScrollDiscover = () => {
        const el = document.getElementById('product-reveal');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="hero" className="hero" ref={heroRef}>
            {/* Background atmosphere */}
            <div className="hero__bg">
                <div className="hero__glow hero__glow--left"></div>
                <div className="hero__glow hero__glow--right"></div>
                <div className="hero__grid"></div>
            </div>

            <div className="container hero__container">
                {/* Left: Text */}
                <div className="hero__content">
                    <div ref={labelRef}>
                        <span className="text-label hero__label">
                            COMING SOON • 2026
                        </span>
                    </div>

                    <div ref={headingRef} className="hero__brand">
                        GOOGLE × SAMSUNG
                    </div>

                    <h1 ref={productNameRef} className="hero__product-name">
                        VISION ONE
                    </h1>

                    <p ref={taglineRef} className="hero__tagline">
                        SEE BEYOND REALITY.
                    </p>

                    <p ref={descRef} className="hero__description text-body">
                        Meet the next generation of AI-powered augmented reality — designed to bring intelligence, information and the world around you into a single, seamless experience.
                    </p>

                    <div ref={btnsRef} className="hero__buttons">
                        <button className="btn btn-primary" onClick={handleExplore}>
                            EXPLORE VISION ONE
                            <ChevronRight size={16} />
                        </button>
                        <button className="btn btn-outline" onClick={handlePreBook}>
                            PRE-BOOK NOW
                        </button>
                    </div>
                </div>

                {/* Right: Product Visual */}
                <div className="hero__visual" ref={glassesRef} aria-hidden="true">
                    <div className="hero__glasses-wrapper">
                        {/* CSS-based premium glasses illustration */}
                        <div className="glasses-visual">
                            {/* Frame bridge / top bar */}
                            <div className="glasses__frame">
                                <div className="glasses__lens glasses__lens--left">
                                    <div className="glasses__lens-inner">
                                        <div className="glasses__lens-reflection"></div>
                                        <div className="glasses__ar-overlay">
                                            <div className="glasses__ar-dot"></div>
                                            <div className="glasses__ar-line"></div>
                                        </div>
                                    </div>
                                </div>
                                <div className="glasses__bridge">
                                    <div className="glasses__bridge-element"></div>
                                </div>
                                <div className="glasses__lens glasses__lens--right">
                                    <div className="glasses__lens-inner">
                                        <div className="glasses__lens-reflection glasses__lens-reflection--2"></div>
                                    </div>
                                </div>
                            </div>

                            {/* Arms / temples */}
                            <div className="glasses__temple glasses__temple--left"></div>
                            <div className="glasses__temple glasses__temple--right"></div>

                            {/* Camera dots */}
                            <div className="glasses__camera glasses__camera--left">
                                <div className="glasses__camera-dot"></div>
                            </div>
                            <div className="glasses__camera glasses__camera--right">
                                <div className="glasses__camera-dot"></div>
                            </div>

                            {/* Tech details */}
                            <div className="glasses__detail glasses__detail--left">
                                <div className="glasses__sensor"></div>
                            </div>
                            <div className="glasses__detail glasses__detail--right">
                                <div className="glasses__sensor"></div>
                            </div>
                        </div>

                        {/* Glow beneath */}
                        <div className="hero__glasses-glow"></div>

                        {/* AR Interface overlay */}
                        <div className="hero__ar-ui">
                            <div className="hero__ar-top">
                                <span>AI ACTIVE</span>
                                <span className="hero__ar-pulse"></span>
                            </div>
                            <div className="hero__ar-scan">
                                <div className="hero__ar-scan-line"></div>
                            </div>
                        </div>
                    </div>

                    {/* Floating tech specs */}
                    <div className="hero__spec hero__spec--1">
                        <span className="spec-label">AR DISPLAY</span>
                        <span className="spec-value">120° FOV</span>
                    </div>
                    <div className="hero__spec hero__spec--2">
                        <span className="spec-label">GOOGLE AI</span>
                        <span className="spec-value">ON-DEVICE</span>
                    </div>
                    <div className="hero__spec hero__spec--3">
                        <span className="spec-label">WEIGHT</span>
                        <span className="spec-value">38g</span>
                    </div>
                </div>
            </div>

            {/* Scroll hint */}
            <button
                className="hero__scroll-hint"
                ref={scrollHintRef}
                onClick={handleScrollDiscover}
                aria-label="Scroll to discover"
            >
                <span className="text-label">SCROLL TO DISCOVER</span>
                <ArrowDown size={16} className="hero__arrow" />
            </button>
        </section>
    );
};

export default Hero;
