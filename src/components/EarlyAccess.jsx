import React, { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle } from 'lucide-react';
import './EarlyAccess.css';

gsap.registerPlugin(ScrollTrigger);

const generateRef = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let ref = 'VO-2026-';
    for (let i = 0; i < 5; i++) {
        ref += chars[Math.floor(Math.random() * chars.length)];
    }
    return ref;
};

const countries = [
    'India', 'United States', 'United Kingdom', 'Germany', 'France',
    'Japan', 'South Korea', 'Australia', 'Canada', 'Singapore',
    'UAE', 'Brazil', 'Netherlands', 'Sweden', 'Other'
];

const EarlyAccess = () => {
    const [formData, setFormData] = useState({
        name: '', email: '', phone: '', country: '', interest: '', agree: false
    });
    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);
    const [refCode, setRefCode] = useState('');
    const sectionRef = useRef(null);
    const contentRef = useRef(null);

    useEffect(() => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(contentRef.current,
                { opacity: 0, y: 60 },
                {
                    opacity: 1, y: 0, duration: 1.2, ease: 'power3.out',
                    scrollTrigger: { trigger: contentRef.current, start: 'top 80%' }
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const validate = () => {
        const errs = {};
        if (!formData.name.trim()) errs.name = 'Name is required';
        if (!formData.email.trim()) {
            errs.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            errs.email = 'Please enter a valid email address';
        }
        if (formData.phone && !/^\+?[\d\s\-().]{7,20}$/.test(formData.phone)) {
            errs.phone = 'Please enter a valid phone number';
        }
        if (!formData.country) errs.country = 'Please select your country';
        if (!formData.interest) errs.interest = 'Please select your interest';
        if (!formData.agree) errs.agree = 'You must agree to receive updates';
        return errs;
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const errs = validate();
        if (Object.keys(errs).length > 0) {
            setErrors(errs);
            return;
        }
        // Generate reference code and show success
        setRefCode(generateRef());
        setSubmitted(true);
    };

    return (
        <section id="early-access" className="early-access section" ref={sectionRef}>
            {/* Background */}
            <div className="early-access__bg">
                <div className="ea-bg-glow"></div>
            </div>

            <div className="container">
                <div className="early-access__content" ref={contentRef}>
                    <div className="early-access__header">
                        <div className="section-label">
                            <span className="text-label">EARLY ACCESS</span>
                        </div>
                        <h2 className="text-display">BE AMONG<br />THE FIRST</h2>
                        <p className="text-subheading early-access__sub">
                            Get priority access when Vision One pre-booking officially opens.
                        </p>
                    </div>

                    {submitted ? (
                        <div className="early-access__success" role="status" aria-live="polite">
                            <div className="ea-success__icon">
                                <CheckCircle size={48} />
                            </div>
                            <h3 className="ea-success__heading">WELCOME TO THE FUTURE.</h3>
                            <p className="ea-success__message">You're on the Vision One early-access list.</p>
                            <div className="ea-success__ref">
                                <span className="text-label">YOUR REFERENCE CODE</span>
                                <span className="ea-success__ref-code">{refCode}</span>
                            </div>
                            <p className="ea-success__note text-body">
                                We'll notify you when Vision One pre-booking opens. Check your inbox for confirmation.
                            </p>
                        </div>
                    ) : (
                        <form className="early-access__form" onSubmit={handleSubmit} noValidate>
                            <div className="ea-form__row ea-form__row--2">
                                <div className="ea-form__field">
                                    <label className="ea-form__label" htmlFor="ea-name">Full Name *</label>
                                    <input
                                        id="ea-name"
                                        type="text"
                                        name="name"
                                        className={`ea-form__input ${errors.name ? 'ea-form__input--error' : ''}`}
                                        placeholder="Your full name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        autoComplete="name"
                                    />
                                    {errors.name && <span className="ea-form__error" role="alert">{errors.name}</span>}
                                </div>

                                <div className="ea-form__field">
                                    <label className="ea-form__label" htmlFor="ea-email">Email Address *</label>
                                    <input
                                        id="ea-email"
                                        type="email"
                                        name="email"
                                        className={`ea-form__input ${errors.email ? 'ea-form__input--error' : ''}`}
                                        placeholder="Your email address"
                                        value={formData.email}
                                        onChange={handleChange}
                                        autoComplete="email"
                                    />
                                    {errors.email && <span className="ea-form__error" role="alert">{errors.email}</span>}
                                </div>
                            </div>

                            <div className="ea-form__row ea-form__row--2">
                                <div className="ea-form__field">
                                    <label className="ea-form__label" htmlFor="ea-phone">Phone Number</label>
                                    <input
                                        id="ea-phone"
                                        type="tel"
                                        name="phone"
                                        className={`ea-form__input ${errors.phone ? 'ea-form__input--error' : ''}`}
                                        placeholder="+91 99999 99999"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        autoComplete="tel"
                                    />
                                    {errors.phone && <span className="ea-form__error" role="alert">{errors.phone}</span>}
                                </div>

                                <div className="ea-form__field">
                                    <label className="ea-form__label" htmlFor="ea-country">Country *</label>
                                    <select
                                        id="ea-country"
                                        name="country"
                                        className={`ea-form__select ${errors.country ? 'ea-form__input--error' : ''}`}
                                        value={formData.country}
                                        onChange={handleChange}
                                    >
                                        <option value="">Select your country</option>
                                        {countries.map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                    {errors.country && <span className="ea-form__error" role="alert">{errors.country}</span>}
                                </div>
                            </div>

                            <div className="ea-form__field">
                                <label className="ea-form__label">Your Interest *</label>
                                <div className="ea-form__interest-grid" role="radiogroup" aria-label="Interest category">
                                    {['Personal Use', 'Business', 'Developer', 'Media', 'Early Access'].map(opt => (
                                        <label key={opt} className={`ea-interest-option ${formData.interest === opt ? 'ea-interest-option--selected' : ''}`}>
                                            <input
                                                type="radio"
                                                name="interest"
                                                value={opt}
                                                checked={formData.interest === opt}
                                                onChange={handleChange}
                                                className="sr-only"
                                            />
                                            {opt}
                                        </label>
                                    ))}
                                </div>
                                {errors.interest && <span className="ea-form__error" role="alert">{errors.interest}</span>}
                            </div>

                            <div className="ea-form__field">
                                <label className={`ea-form__checkbox ${errors.agree ? 'ea-form__checkbox--error' : ''}`}>
                                    <input
                                        type="checkbox"
                                        name="agree"
                                        id="ea-agree"
                                        checked={formData.agree}
                                        onChange={handleChange}
                                    />
                                    <span className="ea-form__checkbox-custom" aria-hidden="true"></span>
                                    <span className="ea-form__checkbox-label">
                                        I agree to receive Vision One launch and early-access updates.
                                    </span>
                                </label>
                                {errors.agree && <span className="ea-form__error" role="alert">{errors.agree}</span>}
                            </div>

                            <button type="submit" className="btn btn-glow ea-form__submit">
                                JOIN THE EARLY ACCESS LIST
                            </button>

                            <p className="ea-form__privacy text-body">
                                Your information is used only for Vision One concept updates. This is a fictional concept — no personal data is transmitted or stored.
                            </p>
                        </form>
                    )}
                </div>
            </div>
        </section>
    );
};

export default EarlyAccess;
