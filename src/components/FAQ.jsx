import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Plus, Minus } from 'lucide-react';
import { soundManager } from '../utils/sound';
import './FAQ.css';

gsap.registerPlugin(ScrollTrigger);

const faqItems = [
    {
        id: 'faq-1',
        question: 'What is Google × Samsung Vision One?',
        answer: 'Vision One is a conceptual next-generation smart glasses platform combining Samsung’s precision hardware engineering and advanced micro-display technology with Google’s on-device artificial intelligence, maps, and live translation ecosystem.',
    },
    {
        id: 'faq-2',
        question: 'How does the AR display work in bright sunlight?',
        answer: 'Vision One employs high-luminance waveguide optics with automated ambient light compensation, ensuring clear, high-contrast holographic overlays whether you are in a dimly lit room or bright outdoor sunlight.',
    },
    {
        id: 'faq-3',
        question: 'Can Vision One support prescription optical lenses?',
        answer: 'Yes. The modular magnetic lens frame is engineered to accommodate custom prescription inserts crafted by certified optical partners, allowing crisp Vision One AR visual acuity tailored to your prescription.',
    },
    {
        id: 'faq-4',
        question: 'How is user privacy and camera data handled?',
        answer: 'Vision One is built privacy-first. Visual analysis is processed on-device whenever possible. A physical hardware LED indicator glows whenever the sensor is active, and no raw image stream is stored without explicit user consent.',
    },
    {
        id: 'faq-5',
        question: 'What is the battery life and charging performance?',
        answer: 'Equipped with ultra-efficient low-power silicon, Vision One is designed for all-day continuous contextual use. The included compact fast-charge case delivers up to 80% battery in just 30 minutes via USB-C.',
    },
    {
        id: 'faq-6',
        question: 'Which devices and operating systems are compatible?',
        answer: 'Vision One pairs seamlessly with Android devices running Android 14 and above through the Google Companion App, with cross-device notification syncing, media controls, and cloud AI synchronization.',
    },
    {
        id: 'faq-7',
        question: 'How can I participate in the Early Access program?',
        answer: 'You can submit your registration in the Early Access section above. Selected participants will receive priority notification, pre-booking windows, and invitations to exclusive regional hands-on reveal sessions.',
    },
];

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(0);
    const sectionRef = useRef(null);
    const headerRef = useRef(null);
    const listRef = useRef(null);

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

            const items = listRef.current?.querySelectorAll('.faq-item');
            items?.forEach((item, i) => {
                gsap.fromTo(item,
                    { opacity: 0, y: 30 },
                    {
                        opacity: 1, y: 0, duration: 0.6, ease: 'power3.out',
                        delay: i * 0.08,
                        scrollTrigger: { trigger: listRef.current, start: 'top 80%' }
                    }
                );
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const toggleItem = (index) => {
        soundManager.playClick();
        setOpenIndex(prev => (prev === index ? -1 : index));
    };

    return (
        <section id="faq" className="faq section" ref={sectionRef}>
            <div className="container">
                <div className="faq__header" ref={headerRef}>
                    <div className="section-label">
                        <span className="text-label">QUESTIONS & ANSWERS</span>
                    </div>
                    <h2 className="text-display">FREQUENTLY<br />ASKED QUESTIONS</h2>
                    <p className="text-subheading faq__sub">
                        Everything you need to know about the Vision One concept, technology and release.
                    </p>
                </div>

                <div className="faq__list" ref={listRef} role="region" aria-label="FAQ Accordion">
                    {faqItems.map((item, i) => {
                        const isOpen = openIndex === i;
                        return (
                            <div
                                key={item.id}
                                className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}
                            >
                                <button
                                    className="faq-item__trigger"
                                    onClick={() => toggleItem(i)}
                                    aria-expanded={isOpen}
                                    aria-controls={`faq-answer-${item.id}`}
                                    id={`faq-question-${item.id}`}
                                >
                                    <span className="faq-item__question">{item.question}</span>
                                    <div className="faq-item__icon" aria-hidden="true">
                                        {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                                    </div>
                                </button>

                                <div
                                    id={`faq-answer-${item.id}`}
                                    className="faq-item__content"
                                    role="region"
                                    aria-labelledby={`faq-question-${item.id}`}
                                    hidden={!isOpen}
                                >
                                    <div className="faq-item__body text-body">
                                        {item.answer}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
