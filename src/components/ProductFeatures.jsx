import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ProductFeatures.css';

gsap.registerPlugin(ScrollTrigger);

const hotspots = [
    {
        id: 'ai-camera',
        number: '01',
        label: 'AI CAMERA',
        description: 'Understands objects, surroundings and visual context in real time using Google AI.',
        position: { top: '18%', left: '7%' },
    },
    {
        id: 'ar-display',
        number: '02',
        label: 'AR DISPLAY',
        description: 'Places useful information naturally within your field of view using precision micro-display technology.',
        position: { top: '35%', left: '30%' },
    },
    {
        id: 'spatial-audio',
        number: '03',
        label: 'SPATIAL AUDIO',
        description: 'Experience immersive directional sound through integrated miniature speakers.',
        position: { top: '18%', right: '7%' },
    },
    {
        id: 'voice-mic',
        number: '04',
        label: 'VOICE MICROPHONES',
        description: 'Interact naturally with your AI assistant using dual-beam noise-cancelling microphones.',
        position: { bottom: '25%', left: '12%' },
    },
    {
        id: 'gesture',
        number: '05',
        label: 'GESTURE SENSOR',
        description: 'Control your experience without reaching for your phone using precision gesture recognition.',
        position: { bottom: '25%', right: '12%' },
    },
    {
        id: 'smart-frame',
        number: '06',
        label: 'SMART FRAME',
        description: 'Designed for lightweight everyday use — just 38g with premium materials for all-day comfort.',
        position: { bottom: '8%', left: '50%', transform: 'translateX(-50%)' },
    },
];

const ProductFeatures = () => {
    const [activeHotspot, setActiveHotspot] = useState(hotspots[0]);
    const sectionRef = useRef(null);
    const titleRef = useRef(null);
    const glassesRef = useRef(null);
    const infoPanelRef = useRef(null);

    useEffect(() => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(titleRef.current,
                { opacity: 0, y: 40 },
                {
                    opacity: 1, y: 0, duration: 1, ease: 'power3.out',
                    scrollTrigger: { trigger: titleRef.current, start: 'top 80%' }
                }
            );
            gsap.fromTo(glassesRef.current,
                { opacity: 0, scale: 0.9 },
                {
                    opacity: 1, scale: 1, duration: 1.2, ease: 'power3.out',
                    scrollTrigger: { trigger: glassesRef.current, start: 'top 80%' }
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const handleHotspotClick = (hotspot) => {
        setActiveHotspot(hotspot);
        if (infoPanelRef.current) {
            gsap.fromTo(infoPanelRef.current,
                { opacity: 0, y: 10, scale: 0.98 },
                { opacity: 1, y: 0, scale: 1, duration: 0.3, ease: 'power2.out' }
            );
        }
    };

    return (
        <section id="features" className="product-features section" ref={sectionRef}>
            <div className="container">
                <div className="product-features__header" ref={titleRef}>
                    <div className="section-label">
                        <span className="text-label">DESIGN</span>
                    </div>
                    <h2 className="text-display">MEET VISION ONE</h2>
                    <p className="text-subheading product-features__sub">
                        Intelligence, vision and connectivity — designed to work together.
                    </p>
                </div>

                <div className="product-features__stage">
                    {/* Center product with hotspots */}
                    <div className="product-features__product" ref={glassesRef}>
                        {/* Product SVG-style CSS illustration (larger version) */}
                        <div className="features-glasses">
                            <div className="features-glasses__inner">
                                <div className="fg-lens fg-lens--left">
                                    <div className="fg-lens-shine"></div>
                                    <div className="fg-lens-grid"></div>
                                </div>
                                <div className="fg-bridge">
                                    <div className="fg-bridge-bar"></div>
                                </div>
                                <div className="fg-lens fg-lens--right">
                                    <div className="fg-lens-shine fg-lens-shine--r"></div>
                                    <div className="fg-lens-grid"></div>
                                </div>
                            </div>
                            <div className="fg-temple fg-temple--left"></div>
                            <div className="fg-temple fg-temple--right"></div>
                            <div className="fg-camera fg-camera--left"></div>
                            <div className="fg-camera fg-camera--right"></div>
                        </div>

                        {/* Hotspot dots */}
                        {hotspots.map((hs) => (
                            <button
                                key={hs.id}
                                className={`features-hotspot ${activeHotspot.id === hs.id ? 'features-hotspot--active' : ''}`}
                                style={hs.position}
                                onClick={() => handleHotspotClick(hs)}
                                aria-label={`Learn about ${hs.label}`}
                                aria-pressed={activeHotspot.id === hs.id}
                            >
                                <div className="features-hotspot__ping"></div>
                                <div className="features-hotspot__dot">
                                    <span>{hs.number}</span>
                                </div>
                                <span className="features-hotspot__name">{hs.label}</span>
                            </button>
                        ))}
                    </div>

                    {/* Info panel */}
                    <div className="product-features__info-panel" ref={infoPanelRef}>
                        <div className="product-features__info-number">{activeHotspot.number}</div>
                        <h3 className="product-features__info-title">{activeHotspot.label}</h3>
                        <p className="product-features__info-desc text-body">{activeHotspot.description}</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProductFeatures;
