import React, { useState, useEffect, useRef, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import './Gallery.css';

gsap.registerPlugin(ScrollTrigger);

const galleryItems = [
    { id: 1, label: 'FRONT VIEW', accent: 'blue', description: 'The complete Vision One frame — precision engineered.' },
    { id: 2, label: 'SIDE VIEW', accent: 'cyan', description: 'Ultra-slim temple design with embedded technology.' },
    { id: 3, label: 'LENS DETAIL', accent: 'violet', description: 'AR micro-display lens with optical precision.' },
    { id: 4, label: 'WEARING VIEW', accent: 'blue', description: 'Designed for all-day comfort and natural wear.' },
    { id: 5, label: 'AR NAVIGATION', accent: 'cyan', description: 'Turn-by-turn directions in your field of view.' },
    { id: 6, label: 'AI INTERFACE', accent: 'violet', description: 'Your AI assistant, always within sight.' },
    { id: 7, label: 'TRANSLATION', accent: 'blue', description: 'Live translation overlay appearing naturally.' },
    { id: 8, label: 'PRODUCT DETAIL', accent: 'cyan', description: 'Every detail crafted with precision materials.' },
];

const ACCENT_COLORS = {
    blue: { bg: 'rgba(59,130,246,0.08)', border: 'rgba(59,130,246,0.2)', text: '#3b82f6' },
    cyan: { bg: 'rgba(6,182,212,0.06)', border: 'rgba(6,182,212,0.2)', text: '#06b6d4' },
    violet: { bg: 'rgba(124,58,237,0.06)', border: 'rgba(124,58,237,0.2)', text: '#7c3aed' },
};

const GalleryPlaceholder = ({ item }) => {
    const colors = ACCENT_COLORS[item.accent];
    return (
        <div
            className={`gallery-placeholder gallery-placeholder--${item.accent}`}
            style={{ background: colors.bg }}
            role="img"
            aria-label={`Vision One — ${item.label}`}
        >
            <div className="gallery-ph__grid"></div>
            <div className="gallery-ph__label-num">{String(item.id).padStart(2, '0')}</div>
            <div className="gallery-ph__label">{item.label}</div>
            <div className="gallery-ph__cross-h"></div>
            <div className="gallery-ph__cross-v"></div>
        </div>
    );
};

const Gallery = () => {
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);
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
                    scrollTrigger: { trigger: headerRef.current, start: 'top 82%' }
                }
            );

            const items = gridRef.current?.querySelectorAll('.gallery-item');
            items?.forEach((item, i) => {
                gsap.fromTo(item,
                    { opacity: 0, scale: 0.95 },
                    {
                        opacity: 1, scale: 1, duration: 0.6, ease: 'power3.out',
                        delay: (i % 4) * 0.08,
                        scrollTrigger: { trigger: gridRef.current, start: 'top 82%' }
                    }
                );
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const openLightbox = (index) => {
        setActiveIndex(index);
        setLightboxOpen(true);
    };

    const closeLightbox = useCallback(() => setLightboxOpen(false), []);

    const navigate = useCallback((dir) => {
        setActiveIndex(prev => (prev + dir + galleryItems.length) % galleryItems.length);
    }, []);

    // Keyboard navigation
    useEffect(() => {
        if (!lightboxOpen) return;
        const handleKey = (e) => {
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') navigate(-1);
            if (e.key === 'ArrowRight') navigate(1);
        };
        document.addEventListener('keydown', handleKey);
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', handleKey);
            document.body.style.overflow = '';
        };
    }, [lightboxOpen, closeLightbox, navigate]);

    const activeItem = galleryItems[activeIndex];

    return (
        <section id="gallery" className="gallery section" ref={sectionRef}>
            <div className="container">
                <div className="gallery__header" ref={headerRef}>
                    <div className="section-label">
                        <span className="text-label">GALLERY</span>
                    </div>
                    <h2 className="text-display">EVERY ANGLE.<br />EVERY DETAIL.</h2>
                </div>

                <div className="gallery__grid" ref={gridRef}>
                    {galleryItems.map((item, i) => (
                        <button
                            key={item.id}
                            className="gallery-item"
                            onClick={() => openLightbox(i)}
                            aria-label={`View ${item.label} — Vision One concept`}
                        >
                            <div className="gallery-item__image">
                                <GalleryPlaceholder item={item} />
                            </div>
                            <div className="gallery-item__overlay">
                                <ZoomIn size={20} />
                                <span className="gallery-item__label">{item.label}</span>
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            {/* Lightbox */}
            {lightboxOpen && (
                <div
                    className="gallery-lightbox"
                    role="dialog"
                    aria-modal="true"
                    aria-label={`Gallery — ${activeItem.label}`}
                    onClick={(e) => { if (e.target === e.currentTarget) closeLightbox(); }}
                >
                    <button className="gallery-lb__close" onClick={closeLightbox} aria-label="Close gallery">
                        <X size={20} />
                    </button>

                    <button
                        className="gallery-lb__nav gallery-lb__nav--prev"
                        onClick={() => navigate(-1)}
                        aria-label="Previous image"
                    >
                        <ChevronLeft size={24} />
                    </button>

                    <div className="gallery-lb__content">
                        <div className="gallery-lb__image">
                            <GalleryPlaceholder item={activeItem} />
                        </div>
                        <div className="gallery-lb__info">
                            <span className="text-label">{activeItem.label}</span>
                            <p className="gallery-lb__description">{activeItem.description}</p>
                            <span className="gallery-lb__counter text-label">
                                {String(activeIndex + 1).padStart(2, '0')} / {String(galleryItems.length).padStart(2, '0')}
                            </span>
                        </div>
                    </div>

                    <button
                        className="gallery-lb__nav gallery-lb__nav--next"
                        onClick={() => navigate(1)}
                        aria-label="Next image"
                    >
                        <ChevronRight size={24} />
                    </button>
                </div>
            )}
        </section>
    );
};

export default Gallery;
