import React, { useState } from 'react';
import { FloatingParticles } from './components/FloatingParticles';
import { AudioPlayerButton } from './components/AudioPlayerButton';
import { CinematicOpening } from './components/CinematicOpening';
import { BandarApologySection } from './components/BandarApologySection';
import { LoveLetterSection } from './components/LoveLetterSection';
import { PromisesSection } from './components/PromisesSection';
import { PookieInteractionSection } from './components/PookieInteractionSection';
import { FinalRomanticSection } from './components/FinalRomanticSection';
import { ForgivenessStatus } from './types';

export default function App() {
  const [forgivenessStatus, setForgivenessStatus] =
    useState<ForgivenessStatus>('pending');

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F0E7] text-[#3C2930] selection:bg-[#D9A7AE] selection:text-[#3C2930] relative overflow-x-hidden">
      {/* Ambient background particles (hearts, rose petals, golden sparkles) */}
      <FloatingParticles />

      {/* Floating Audio Controller */}
      <AudioPlayerButton />

      {/* Main Content Flow */}
      <main className="relative z-10 flex flex-col items-center w-full">
        {/* Section 1: Cinematic Opening */}
        <CinematicOpening
          onOpenSurprise={() => scrollToSection('bandar-apology')}
        />

        {/* Section 2: The Bandar Apology */}
        <BandarApologySection />

        {/* Section 3: A Little Love Letter */}
        <LoveLetterSection
          onReadPromises={() => scrollToSection('my-promises')}
        />

        {/* Section 4: My Little Promises */}
        <PromisesSection />

        {/* Section 5: Cute Pookie Interaction */}
        <PookieInteractionSection
          status={forgivenessStatus}
          onStatusChange={setForgivenessStatus}
        />

        {/* Section 6: Final Romantic Section */}
        <FinalRomanticSection status={forgivenessStatus} />
      </main>
    </div>
  );
}
