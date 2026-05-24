import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';

import LoadingScreen from './components/LoadingScreen';
import PasswordScreen from './components/PasswordScreen';
import CustomCursor from './components/CustomCursor';
import StarField from './components/StarField';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import HowWeMetSection from './components/HowWeMetSection';
import LoveLetterSection from './components/LoveLetterSection';
import TimelineSection from './components/TimelineSection';
import PhotoGallery from './components/PhotoGallery';
import WhyILoveYouSection from './components/WhyILoveYouSection';
import CountdownSection from './components/CountdownSection';
import SurpriseSection from './components/SurpriseSection';
import MusicPlayer from './components/MusicPlayer';
import Footer from './components/Footer';

export default function App() {
  const [stage, setStage] = useState('loading'); // loading | password | main

  return (
    <div className="relative">
      <CustomCursor />

      <AnimatePresence mode="wait">
        {stage === 'loading' && (
          <LoadingScreen key="loading" onComplete={() => setStage('password')} />
        )}

        {stage === 'password' && (
          <PasswordScreen key="password" onUnlock={() => setStage('main')} />
        )}
      </AnimatePresence>

      {stage === 'main' && (
        <>
          <StarField />
          <Navigation />
          <main>
            <HeroSection />
            <HowWeMetSection />
            <LoveLetterSection />
            <TimelineSection />
            <PhotoGallery />
            <WhyILoveYouSection />
            <CountdownSection />
            <SurpriseSection />
          </main>
          <Footer />
          <MusicPlayer />
        </>
      )}
    </div>
  );
}
