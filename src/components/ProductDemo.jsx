import React, { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, X, Volume2, VolumeX } from 'lucide-react';
import './ProductDemo.css';

gsap.registerPlugin(ScrollTrigger);

const ProductDemo = () => {
    const [modalOpen, setModalOpen] = useState(false);
    const [soundOn, setSoundOn] = useState(false);
    const sectionRef = useRef(null);
    const contentRef = useRef(null);

    useEffect(() => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(contentRef.current,
                { opacity: 0, y: 50 },
                {
                    opacity: 1, y: 0, duration: 1, ease: 'power3.out',
                    scrollTrigger: { trigger: contentRef.current, start: 'top 80%' }
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    // Close modal on escape
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape' && modalOpen) setModalOpen(false);
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [modalOpen]);

    // Lock body scroll when modal open
    useEffect(() => {
        document.body.style.overflow = modalOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [modalOpen]);

    return (
        <section id="demo" className="product-demo section" ref={sectionRef}>
            <div className="container">
                <div className="product-demo__content" ref={contentRef}>
                    <div className="section-label">
                        <span className="text-label">DEMO</span>
                    </div>
                    <h2 className="text-display product-demo__heading">
                        EXPERIENCE<br />VISION ONE
                    </h2>
                    <p className="text-subheading product-demo__sub">
                        A cinematic look at what it means to see beyond reality.
                    </p>

                    {/* Video placeholder */}
                    <div className="product-demo__video-area" role="img" aria-label="Vision One product demo video placeholder">
                        <div className="product-demo__video-bg">
                            {/* Futuristic video placeholder */}
                            <div className="demo-placeholder">
                                <div className="demo-placeholder__lines">
                                    {Array.from({ length: 8 }).map((_, i) => (
                                        <div key={i} className="demo-placeholder__line" style={{ animationDelay: `${i * 0.15}s` }}></div>
                                    ))}
                                </div>
                                <div className="demo-placeholder__text">
                                    <div className="demo-placeholder__label text-label">VISION ONE</div>
                                    <div className="demo-placeholder__sublabel">THE EXPERIENCE</div>
                                </div>
                                <div className="demo-placeholder__grid"></div>
                            </div>

                            {/* Play button overlay */}
                            <div className="product-demo__overlay">
                                <button
                                    className="product-demo__play-btn"
                                    onClick={() => setModalOpen(true)}
                                    aria-label="Watch the Vision One experience demo"
                                >
                                    <div className="product-demo__play-ring"></div>
                                    <div className="product-demo__play-ring product-demo__play-ring--2"></div>
                                    <Play size={28} fill="currentColor" />
                                </button>
                                <p className="product-demo__watch-label text-label">WATCH THE EXPERIENCE</p>
                            </div>

                            {/* Sound toggle */}
                            <button
                                className="product-demo__sound-toggle"
                                onClick={() => setSoundOn(!soundOn)}
                                aria-label={soundOn ? 'Mute sound' : 'Enable sound'}
                            >
                                {soundOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
                                <span>{soundOn ? 'SOUND ON' : 'SOUND OFF'}</span>
                            </button>
                        </div>
                    </div>

                    {/* Enter experience CTA */}
                    <div className="product-demo__cta">
                        <button className="btn btn-outline" onClick={() => setModalOpen(true)}>
                            ENTER THE EXPERIENCE
                        </button>
                    </div>
                </div>
            </div>

            {/* Modal */}
            {modalOpen && (
                <div
                    className="demo-modal"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Vision One demo experience"
                    onClick={(e) => { if (e.target === e.currentTarget) setModalOpen(false); }}
                >
                    <div className="demo-modal__content">
                        <button
                            className="demo-modal__close"
                            onClick={() => setModalOpen(false)}
                            aria-label="Close demo"
                        >
                            <X size={20} />
                        </button>

                        <div className="demo-modal__screen">
                            <div className="demo-modal__placeholder">
                                <div className="demo-modal__placeholder-visual">
                                    <div className="dm-crosshair">
                                        <div className="dm-crosshair-h"></div>
                                        <div className="dm-crosshair-v"></div>
                                        <div className="dm-crosshair-corner dm-crosshair-corner--tl"></div>
                                        <div className="dm-crosshair-corner dm-crosshair-corner--tr"></div>
                                        <div className="dm-crosshair-corner dm-crosshair-corner--bl"></div>
                                        <div className="dm-crosshair-corner dm-crosshair-corner--br"></div>
                                        <div className="dm-scan"></div>
                                    </div>
                                </div>
                                <p className="demo-modal__placeholder-text text-label">
                                    VISION ONE — CONCEPT DEMO
                                </p>
                                <p className="demo-modal__placeholder-sub text-body">
                                    A video asset would be placed here in production.<br />
                                    This is a fictional concept demonstration.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default ProductDemo;
