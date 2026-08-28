import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ProductReveal.css';

gsap.registerPlugin(ScrollTrigger);

const ProductReveal = () => {
    const sectionRef = useRef(null);
    const glassesRef = useRef(null);
    const glowRef = useRef(null);
    const textRef = useRef(null);
    const hotspotsRef = useRef(null);

    useEffect(() => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced) {
            gsap.set([glassesRef.current, textRef.current], { opacity: 1, scale: 1, rotateY: 0 });
            return;
        }

        const ctx = gsap.context(() => {
            // Main scroll-controlled reveal timeline
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top top',
                    end: 'bottom bottom',
                    scrub: 1.5,
                    pin: true,
                    pinSpacing: true,
                },
            });

            // Step 1: darkness → atmospheric glow
            tl.fromTo(glowRef.current,
                { opacity: 0, scale: 0.5 },
                { opacity: 1, scale: 1.2, duration: 1, ease: 'power2.out' }
            );

            // Step 2: glasses silhouette appears
            tl.fromTo(glassesRef.current,
                { opacity: 0, scale: 0.8, rotateY: -20 },
                { opacity: 0.4, scale: 0.95, rotateY: 0, duration: 1, ease: 'power2.out' },
                '-=0.5'
            );

            // Step 3: glasses become fully visible + slight rotation
            tl.to(glassesRef.current, {
                opacity: 1,
                scale: 1,
                rotateY: 15,
                duration: 1.5,
                ease: 'power2.inOut'
            });

            // Step 4: reverse rotation (swing through)
            tl.to(glassesRef.current, {
                rotateY: -5,
                duration: 1,
                ease: 'power2.inOut'
            });

            // Step 5: settle + zoom
            tl.to(glassesRef.current, {
                rotateY: 0,
                scale: 1.05,
                duration: 0.8,
                ease: 'power2.out'
            });

            // Step 6: hotspots appear
            tl.fromTo(hotspotsRef.current,
                { opacity: 0, scale: 0.9 },
                { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.7)' },
                '-=0.2'
            );

            // Step 7: text appears
            tl.fromTo(textRef.current,
                { opacity: 0, y: 40 },
                { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
                '-=0.3'
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="product-reveal" className="product-reveal" ref={sectionRef}>
            <div className="container product-reveal__inner">
                {/* Background */}
                <div className="product-reveal__bg">
                    <div className="product-reveal__glow" ref={glowRef}></div>
                    <div className="product-reveal__vignette"></div>
                </div>

                {/* Product Visual */}
                <div className="product-reveal__stage">
                    <div className="product-reveal__glasses" ref={glassesRef} aria-label="Vision One smart glasses product reveal">
                        {/* Large product illustration */}
                        <div className="reveal-glasses">
                            {/* Main frame */}
                            <div className="reveal-glasses__frame">
                                <div className="reveal-glasses__lens reveal-glasses__lens--left">
                                    <div className="reveal-lens-glow"></div>
                                    <div className="reveal-lens-reflection"></div>
                                    <div className="reveal-lens-grid"></div>
                                </div>
                                <div className="reveal-glasses__bridge">
                                    <div className="reveal-bridge-inner"></div>
                                </div>
                                <div className="reveal-glasses__lens reveal-glasses__lens--right">
                                    <div className="reveal-lens-glow reveal-lens-glow--right"></div>
                                    <div className="reveal-lens-reflection reveal-lens-reflection--right"></div>
                                    <div className="reveal-lens-grid"></div>
                                </div>
                            </div>
                            {/* Temples */}
                            <div className="reveal-glasses__temple reveal-glasses__temple--left"></div>
                            <div className="reveal-glasses__temple reveal-glasses__temple--right"></div>
                            {/* Light sweep */}
                            <div className="reveal-glasses__sweep"></div>
                            {/* Cameras */}
                            <div className="reveal-glasses__camera reveal-glasses__camera--left"></div>
                            <div className="reveal-glasses__camera reveal-glasses__camera--right"></div>
                        </div>

                        {/* Hotspots */}
                        <div className="reveal-hotspots" ref={hotspotsRef}>
                            <div className="reveal-hotspot" style={{ top: '22%', left: '10%' }}>
                                <div className="hotspot-ping"></div>
                                <div className="hotspot-dot"></div>
                                <span className="hotspot-label">AI CAMERA</span>
                            </div>
                            <div className="reveal-hotspot" style={{ top: '30%', left: '38%' }}>
                                <div className="hotspot-ping"></div>
                                <div className="hotspot-dot"></div>
                                <span className="hotspot-label">AR DISPLAY</span>
                            </div>
                            <div className="reveal-hotspot" style={{ top: '22%', right: '10%' }}>
                                <div className="hotspot-ping"></div>
                                <div className="hotspot-dot"></div>
                                <span className="hotspot-label">SENSORS</span>
                            </div>
                        </div>
                    </div>

                    {/* Light line beneath */}
                    <div className="product-reveal__ground"></div>
                </div>

                {/* Text */}
                <div className="product-reveal__text" ref={textRef}>
                    <h2 className="text-display gradient-text">VISION ONE</h2>
                    <p className="text-label">SEE WHAT'S NEXT.</p>
                </div>
            </div>
        </section>
    );
};

export default ProductReveal;
