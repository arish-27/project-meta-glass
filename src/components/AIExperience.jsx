import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './AIExperience.css';

gsap.registerPlugin(ScrollTrigger);

const conversation = [
    { role: 'user', text: 'What am I looking at?' },
    { role: 'ai', text: "You're looking at the Central Library, built in 1924. It houses over 2 million volumes." },
    { role: 'user', text: 'How far is it?' },
    { role: 'ai', text: "Approximately 600 meters north-east.\nWould you like directions?" },
];

const AIExperience = () => {
    const sectionRef = useRef(null);
    const headerRef = useRef(null);
    const interfaceRef = useRef(null);
    const isReduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const [progress, setProgress] = useState(isReduced ? 100 : 0);
    const [visibleMessages, setVisibleMessages] = useState(() => isReduced ? conversation.map((_, i) => i) : []);
    const [scanning, setScanning] = useState(!isReduced);

    useEffect(() => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced) return;

        // Simulate scanning then conversation
        const scanTimer = setTimeout(() => setScanning(false), 1800);
        const progressTimer = setInterval(() => {
            setProgress(p => {
                if (p >= 100) { clearInterval(progressTimer); return 100; }
                return p + 4;
            });
        }, 60);

        // Reveal messages one by one
        conversation.forEach((msg, i) => {
            setTimeout(() => {
                setVisibleMessages(prev => [...prev, i]);
            }, 2200 + i * 900);
        });

        return () => {
            clearTimeout(scanTimer);
            clearInterval(progressTimer);
        };
    }, []);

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
            gsap.fromTo(interfaceRef.current,
                { opacity: 0, y: 60, scale: 0.97 },
                {
                    opacity: 1, y: 0, scale: 1, duration: 1.2, ease: 'power3.out',
                    scrollTrigger: { trigger: interfaceRef.current, start: 'top 80%' }
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="ai-experience" className="ai-experience section" ref={sectionRef}>
            <div className="container">
                <div className="ai-experience__header" ref={headerRef}>
                    <div className="section-label">
                        <span className="text-label">AI</span>
                    </div>
                    <h2 className="text-display">YOUR AI.<br />EVERYWHERE.</h2>
                    <p className="text-subheading ai-experience__sub">
                        Vision One's AI understands your world in real time — so you don't have to stop and search.
                    </p>
                </div>

                <div className="ai-experience__interface" ref={interfaceRef}>
                    {/* Status bar */}
                    <div className="ai-interface__status-bar">
                        <div className="ai-interface__status-left">
                            <div className="ai-status-dot"></div>
                            <span>{scanning ? 'ANALYZING ENVIRONMENT...' : 'ENVIRONMENT ANALYZED'}</span>
                        </div>
                        <div className="ai-interface__status-right">
                            <span>VISION ONE AI</span>
                            <div className="ai-status-active"></div>
                        </div>
                    </div>

                    <div className="ai-interface__body">
                        {/* Left: Visual analyzer */}
                        <div className="ai-interface__visual">
                            <div className="ai-visual__scan-area">
                                <div className="ai-visual__crosshair">
                                    <div className="ai-visual__crosshair-h"></div>
                                    <div className="ai-visual__crosshair-v"></div>
                                    <div className="ai-visual__corner ai-visual__corner--tl"></div>
                                    <div className="ai-visual__corner ai-visual__corner--tr"></div>
                                    <div className="ai-visual__corner ai-visual__corner--bl"></div>
                                    <div className="ai-visual__corner ai-visual__corner--br"></div>
                                    {scanning && <div className="ai-visual__scan-line"></div>}
                                </div>
                                <div className="ai-visual__label">
                                    {scanning ? 'SCANNING...' : 'CENTRAL LIBRARY'}
                                </div>
                            </div>

                            {/* Progress bar */}
                            <div className="ai-visual__progress-section">
                                <div className="ai-visual__progress-label">
                                    <span>VISUAL ANALYSIS</span>
                                    <span>{progress}%</span>
                                </div>
                                <div className="ai-visual__progress-track">
                                    <div
                                        className="ai-visual__progress-bar"
                                        style={{ width: `${progress}%` }}
                                    ></div>
                                </div>
                            </div>

                            {/* Waveform */}
                            <div className="ai-visual__waveform">
                                {Array.from({ length: 24 }).map((_, i) => (
                                    <div
                                        key={i}
                                        className="ai-waveform-bar"
                                        style={{
                                            animationDelay: `${i * 0.08}s`,
                                            height: `${Math.sin(i * 0.6) * 12 + 16}px`,
                                        }}
                                    ></div>
                                ))}
                            </div>
                        </div>

                        {/* Right: Conversation */}
                        <div className="ai-interface__conversation">
                            <div className="ai-conv__label text-label">VISION ONE CONVERSATION</div>
                            <div className="ai-conv__messages">
                                {conversation.map((msg, i) => (
                                    <div
                                        key={i}
                                        className={`ai-conv__message ai-conv__message--${msg.role} ${visibleMessages.includes(i) ? 'ai-conv__message--visible' : ''}`}
                                    >
                                        <div className="ai-conv__message-role">
                                            {msg.role === 'user' ? 'YOU' : 'VISION ONE'}
                                        </div>
                                        <div className="ai-conv__message-text">{msg.text}</div>
                                    </div>
                                ))}
                            </div>

                            {/* Particles */}
                            <div className="ai-conv__particles" aria-hidden="true">
                                {[
                                    { left: '15%', top: '25%', delay: '0s' },
                                    { left: '75%', top: '15%', delay: '0.5s' },
                                    { left: '45%', top: '65%', delay: '1s' },
                                    { left: '85%', top: '80%', delay: '1.5s' },
                                    { left: '20%', top: '85%', delay: '2s' },
                                    { left: '60%', top: '40%', delay: '2.5s' },
                                ].map((pt, i) => (
                                    <div
                                        key={i}
                                        className="ai-particle"
                                        style={{
                                            left: pt.left,
                                            top: pt.top,
                                            animationDelay: pt.delay,
                                        }}
                                    ></div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AIExperience;
