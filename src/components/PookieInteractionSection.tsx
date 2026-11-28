import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, Smile, RefreshCw } from 'lucide-react';
import { APOLOGY_DATA } from '../utils/apologyData';
import { romanticAudio } from '../utils/audioSynth';
import { ForgivenessStatus } from '../types';

interface Props {
  status: ForgivenessStatus;
  onStatusChange: (status: ForgivenessStatus) => void;
}

export const PookieInteractionSection: React.FC<Props> = ({
  status,
  onStatusChange,
}) => {
  const [clickCount, setClickCount] = useState<number>(0);

  const triggerRomanticConfetti = () => {
    // Multi-burst romantic heart & golden confetti
    try {
      const scalar = 2.5;
      const heartShape = confetti.shapeFromPath({
        path: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
      });

      confetti({
        particleCount: 45,
        spread: 70,
        origin: { y: 0.65 },
        colors: ['#762E43', '#D9A7AE', '#C6A58A', '#FFFFFF'],
        shapes: [heartShape, 'circle'],
        scalar,
      });

      setTimeout(() => {
        confetti({
          particleCount: 35,
          angle: 60,
          spread: 55,
          origin: { x: 0.2, y: 0.6 },
          colors: ['#D9A7AE', '#C6A58A', '#762E43'],
        });
        confetti({
          particleCount: 35,
          angle: 120,
          spread: 55,
          origin: { x: 0.8, y: 0.6 },
          colors: ['#D9A7AE', '#C6A58A', '#762E43'],
        });
      }, 250);
    } catch {
      // Confetti fallback
    }
  };

  const handleAccept = () => {
    setClickCount((c) => c + 1);
    onStatusChange('forgiven');
    romanticAudio.playChime(1.25);
    triggerRomanticConfetti();
  };

  const handleDecline = () => {
    setClickCount((c) => c + 1);
    onStatusChange('needs_time');
    romanticAudio.playChime(0.9);
  };

  const handleReset = () => {
    onStatusChange('pending');
  };

  return (
    <section
      id="pookie-question"
      className="relative w-full max-w-4xl mx-auto px-4 py-16 sm:py-24 z-10 scroll-mt-10"
    >
      <div className="glass-card p-8 sm:p-12 md:p-16 border-2 border-white/80 shadow-2xl text-center relative overflow-hidden bg-gradient-to-b from-white/60 via-white/45 to-[#E8D5C4]/40">
        {/* Subtle decorative heart aura */}
        <div
          aria-hidden="true"
          className="absolute -top-20 left-1/2 -translate-x-1/2 w-64 h-64 bg-[#D9A7AE]/25 rounded-full blur-3xl pointer-events-none -z-10"
        />

        {/* Small intro banner */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-pill text-[#762E43] text-xs font-medium mb-6">
          <span>🐒</span>
          <span>A moment of truth for your Bandar</span>
        </div>

        {/* Heading */}
        <h2 className="font-serif-heading text-3xl sm:text-4xl md:text-5xl text-[#3C2930] mb-4 font-normal">
          {APOLOGY_DATA.interactive.heading}
        </h2>

        {/* Main question */}
        <p className="font-romantic-italic text-2xl sm:text-3xl text-[#762E43] font-medium mb-10 max-w-lg mx-auto">
          "{APOLOGY_DATA.interactive.question}"
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-10">
          <button
            onClick={handleAccept}
            type="button"
            className={`btn-burgundy px-8 py-4 rounded-full text-base sm:text-lg font-medium cursor-pointer inline-flex items-center gap-2.5 transition-all duration-300 ${
              status === 'forgiven'
                ? 'ring-4 ring-[#C6A58A] scale-105 shadow-2xl'
                : ''
            } focus:outline-none focus-visible:ring-2 focus-visible:ring-[#762E43]`}
          >
            <Heart className="w-5 h-5 text-[#D9A7AE] fill-[#D9A7AE]" />
            <span>{APOLOGY_DATA.interactive.acceptBtn}</span>
          </button>

          <button
            onClick={handleDecline}
            type="button"
            className={`btn-gold-outline px-8 py-4 rounded-full text-base sm:text-lg font-medium cursor-pointer inline-flex items-center gap-2.5 transition-all duration-300 ${
              status === 'needs_time'
                ? 'ring-2 ring-[#762E43] bg-white/90 scale-105'
                : ''
            } focus:outline-none focus-visible:ring-2 focus-visible:ring-[#762E43]`}
          >
            <span>🐒</span>
            <span>{APOLOGY_DATA.interactive.declineBtn}</span>
          </button>
        </div>

        {/* Dynamic Response Cards */}
        {status === 'forgiven' && (
          <div className="mt-8 p-6 sm:p-8 rounded-3xl bg-white/80 border-2 border-[#C6A58A] shadow-xl animate-float-gentle text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#762E43]/10 text-[#762E43] mb-4">
              <Sparkles className="w-6 h-6 text-[#C6A58A]" />
            </div>
            <h3 className="font-serif-heading text-2xl sm:text-3xl text-[#762E43] font-medium mb-2">
              {APOLOGY_DATA.interactive.acceptedMessage.headline}
            </h3>
            <p className="text-[#3C2930] text-lg font-light mb-3">
              {APOLOGY_DATA.interactive.acceptedMessage.body}
            </p>
            <p className="font-romantic-italic text-xl text-[#762E43] font-semibold">
              {APOLOGY_DATA.interactive.acceptedMessage.hug}
            </p>
          </div>
        )}

        {status === 'needs_time' && (
          <div className="mt-8 p-6 sm:p-8 rounded-3xl bg-white/80 border-2 border-[#D9A7AE] shadow-xl text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#E8D5C4]/60 text-[#762E43] mb-4">
              <Smile className="w-6 h-6 text-[#762E43]" />
            </div>
            <h3 className="font-serif-heading text-2xl sm:text-3xl text-[#762E43] font-medium mb-2">
              {APOLOGY_DATA.interactive.needsTimeMessage.headline}
            </h3>
            <p className="text-[#3C2930] text-lg font-light mb-3">
              {APOLOGY_DATA.interactive.needsTimeMessage.body}
            </p>
            <p className="font-romantic-italic text-lg sm:text-xl text-[#806B70] italic">
              {APOLOGY_DATA.interactive.needsTimeMessage.reassurance}
            </p>
          </div>
        )}

        {status !== 'pending' && (
          <div className="mt-6 flex justify-center">
            <button
              onClick={handleReset}
              type="button"
              className="text-xs text-[#806B70] hover:text-[#762E43] inline-flex items-center gap-1 transition-colors underline cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Change your answer anytime</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
