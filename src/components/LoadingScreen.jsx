import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Volume2, VolumeX } from 'lucide-react';
import './LoadingScreen.css';

const LoadingScreen = ({ onComplete }) => {
    const containerRef = useRef(null);
    const googleRef = useRef(null);
    const crossRef = useRef(null);
    const samsungRef = useRef(null);
    const visionRef = useRef(null);
    const lineRef = useRef(null);
    const initRef = useRef(null);
    const enterRef = useRef(null);
    const [ready, setReady] = useState(() => {
        if (typeof window !== 'undefined') {
            return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        }
        return false;
    });

    useEffect(() => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced) return;

        const tl = gsap.timeline({
            onComplete: () => {
                setReady(true);
                if (enterRef.current) {
                    gsap.fromTo(enterRef.current,
                        { opacity: 0, y: 15 },
                        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
                    );
                }
            },
        });

        // Initial states
        gsap.set([googleRef.current, crossRef.current, samsungRef.current, visionRef.current, lineRef.current, initRef.current], {
            opacity: 0,
            y: 20,
        });

        tl
            .to(googleRef.current, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, 0.1)
            .to(crossRef.current, { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' }, 0.3)
            .to(samsungRef.current, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, 0.5)
            .to(visionRef.current, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, 0.85)
            .to(lineRef.current, { opacity: 1, y: 0, width: '100%', duration: 0.5, ease: 'power3.out' }, 1.1)
            .to(initRef.current, { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' }, 1.3);

        return () => {
            tl.kill();
        };
    }, []);

    const handleEnter = (withSound) => {
        gsap.to(containerRef.current, {
            opacity: 0,
            duration: 0.6,
            ease: 'power2.inOut',
            onComplete: () => {
                if (onComplete) onComplete(withSound);
            },
        });
    };

    return (
        <div className="loading-screen" ref={containerRef} role="dialog" aria-modal="true" aria-label="Loading Vision One experience">
            <div className="loading-content">
                <div className="loading-brand">
                    <span className="loading-brand-text loading-google" ref={googleRef}>GOOGLE</span>
                    <span className="loading-cross" ref={crossRef}>×</span>
                    <span className="loading-brand-text loading-samsung" ref={samsungRef}>SAMSUNG</span>
                </div>
                <div className="loading-product" ref={visionRef}>
                    <span className="loading-vision">VISION ONE</span>
                </div>
                <div className="loading-line-container">
                    <div className="loading-line" ref={lineRef}></div>
                </div>

                {!ready ? (
                    <p className="loading-init-text" ref={initRef}>INITIALIZING THE EXPERIENCE...</p>
                ) : (
                    <div className="loading-enter-wrapper" ref={enterRef}>
                        <div className="loading-actions">
                            <button
                                className="btn btn-glow loading-btn"
                                onClick={() => handleEnter(true)}
                                aria-label="Enter experience with sound on"
                            >
                                <Volume2 size={16} />
                                ENTER THE EXPERIENCE • SOUND ON
                            </button>
                            <button
                                className="btn btn-outline loading-btn loading-btn--secondary"
                                onClick={() => handleEnter(false)}
                                aria-label="Enter experience with sound muted"
                            >
                                <VolumeX size={16} />
                                ENTER MUTED
                            </button>
                        </div>
                        <p className="loading-note text-label">EXPERIENCE DESIGNED WITH SPATIAL AUDIO</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default LoadingScreen;
