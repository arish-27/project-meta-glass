import React, { useState } from 'react';
import './App.css';

import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductReveal from './components/ProductReveal';
import WhatIf from './components/WhatIf';
import ProductFeatures from './components/ProductFeatures';
import AIExperience from './components/AIExperience';
import UseCases from './components/UseCases';
import Collaboration from './components/Collaboration';
import ProductDemo from './components/ProductDemo';
import Technology from './components/Technology';
import Specifications from './components/Specifications';
import LaunchEvent from './components/LaunchEvent';
import Countdown from './components/Countdown';
import EarlyAccess from './components/EarlyAccess';
import Gallery from './components/Gallery';
import FAQ from './components/FAQ';
import Newsletter from './components/Newsletter';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

import { soundManager } from './utils/sound';

function App() {
  const [loading, setLoading] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(false);

  const handleLoadingComplete = (withSound = false) => {
    setLoading(false);
    if (withSound) {
      const active = soundManager.setEnabled(true);
      setSoundEnabled(active);
    }
  };

  const handleToggleSound = () => {
    const active = soundManager.toggle();
    setSoundEnabled(active);
  };

  return (
    <>
      {loading && <LoadingScreen onComplete={handleLoadingComplete} />}

      <div className={`app ${loading ? 'app--loading' : 'app--ready'}`}>
        <Navbar soundEnabled={soundEnabled} onToggleSound={handleToggleSound} />
        <main>
          <Hero />
          <ProductReveal />
          <WhatIf />
          <ProductFeatures />
          <AIExperience />
          <UseCases />
          <Collaboration />
          <ProductDemo />
          <Technology />
          <Specifications />
          <LaunchEvent />
          <Countdown />
          <EarlyAccess />
          <Gallery />
          <FAQ />
          <Newsletter />
          <FinalCTA />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
