// Safe Web Audio API synthesizer for futuristic soundscapes & interaction feedback
// Audio context is created ONLY after explicit user gesture.

class SoundManager {
    constructor() {
        this.ctx = null;
        this.isEnabled = false;
        this.ambientGain = null;
        this.ambientOsc1 = null;
        this.ambientOsc2 = null;
        this.lfo = null;
    }

    init() {
        if (!this.ctx && typeof window !== 'undefined') {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (AudioContext) {
                this.ctx = new AudioContext();
            }
        }
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    toggle() {
        this.init();
        this.isEnabled = !this.isEnabled;
        if (this.isEnabled) {
            this.startAmbient();
            this.playChime(600, 0.1);
        } else {
            this.stopAmbient();
        }
        return this.isEnabled;
    }

    setEnabled(enabled) {
        if (enabled === this.isEnabled) return this.isEnabled;
        return this.toggle();
    }

    startAmbient() {
        if (!this.ctx || !this.isEnabled) return;
        try {
            if (this.ambientGain) return; // already running

            const now = this.ctx.currentTime;
            this.ambientGain = this.ctx.createGain();
            this.ambientGain.gain.setValueAtTime(0.001, now);
            this.ambientGain.gain.exponentialRampToValueAtTime(0.04, now + 2);

            // Low subtle futuristic sine drone
            this.ambientOsc1 = this.ctx.createOscillator();
            this.ambientOsc1.type = 'sine';
            this.ambientOsc1.frequency.setValueAtTime(55, now); // A1 note

            this.ambientOsc2 = this.ctx.createOscillator();
            this.ambientOsc2.type = 'sine';
            this.ambientOsc2.frequency.setValueAtTime(110, now); // A2 note

            // Subtle filter
            const filter = this.ctx.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(220, now);

            this.ambientOsc1.connect(filter);
            this.ambientOsc2.connect(filter);
            filter.connect(this.ambientGain);
            this.ambientGain.connect(this.ctx.destination);

            this.ambientOsc1.start();
            this.ambientOsc2.start();
        } catch (e) {
            console.warn('Ambient sound init error', e);
        }
    }

    stopAmbient() {
        if (!this.ctx || !this.ambientGain) return;
        try {
            const now = this.ctx.currentTime;
            this.ambientGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);
            setTimeout(() => {
                if (this.ambientOsc1) {
                    try { this.ambientOsc1.stop(); } catch { }
                    this.ambientOsc1.disconnect();
                    this.ambientOsc1 = null;
                }
                if (this.ambientOsc2) {
                    try { this.ambientOsc2.stop(); } catch { }
                    this.ambientOsc2.disconnect();
                    this.ambientOsc2 = null;
                }
                if (this.ambientGain) {
                    this.ambientGain.disconnect();
                    this.ambientGain = null;
                }
            }, 900);
        } catch (e) {
            console.warn('Ambient sound stop error', e);
        }
    }

    playClick() {
        if (!this.ctx || !this.isEnabled) return;
        try {
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(1200, now);
            osc.frequency.exponentialRampToValueAtTime(400, now + 0.04);

            gain.gain.setValueAtTime(0.05, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

            osc.connect(gain);
            gain.connect(this.ctx.destination);

            osc.start(now);
            osc.stop(now + 0.05);
        } catch { }
    }

    playChime(freq = 880, duration = 0.3) {
        if (!this.ctx || !this.isEnabled) return;
        try {
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();

            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, now);
            osc.frequency.exponentialRampToValueAtTime(freq * 1.5, now + duration);

            gain.gain.setValueAtTime(0.08, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

            osc.connect(gain);
            gain.connect(this.ctx.destination);

            osc.start(now);
            osc.stop(now + duration + 0.02);
        } catch { }
    }
}

export const soundManager = new SoundManager();
