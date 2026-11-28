import React from 'react';
import { Heart, Sparkles } from 'lucide-react';
import { APOLOGY_DATA } from '../utils/apologyData';
import { romanticAudio } from '../utils/audioSynth';

interface Props {
  onOpenSurprise: () => void;
}

export const CinematicOpening: React.FC<Props> = ({ onOpenSurprise }) => {
  const handleClick = () => {
    romanticAudio.playChime(1.2);
    onOpenSurprise();
  };

  return (
    <header className="relative min-h-screen w-full flex items-center justify-center px-4 py-16 overflow-hidden">
      {/* Warm candlelight glow & blurred rose aura */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[540px] md:w-[700px] h-[340px] sm:h-[540px] md:h-[700px] rounded-full pointer-events-none opacity-45"
        style={{
          background:
            'radial-gradient(circle, rgba(217, 167, 174, 0.45) 0%, rgba(232, 213, 196, 0.35) 45%, rgba(248, 240, 231, 0) 70%)',
        }}
      />

      {/* Decorative floral corners */}
      <div
        aria-hidden="true"
        className="absolute top-8 left-8 text-[#C6A58A]/35 pointer-events-none select-none"
      >
        <Sparkles className="w-8 h-8" />
      </div>
      <div
        aria-hidden="true"
        className="absolute bottom-8 right-8 text-[#C6A58A]/35 pointer-events-none select-none"
      >
        <Sparkles className="w-8 h-8" />
      </div>

      {/* Glassmorphism Hero Card */}
      <div className="relative z-10 w-full max-w-2xl mx-auto glass-card p-8 sm:p-12 md:p-16 text-center border border-white/70 shadow-2xl">
        {/* Subtle glowing center heart */}
        <div className="flex justify-center mb-6">
          <div className="relative flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-tr from-[#E8D5C4] to-[#F8F0E7] border border-[#C6A58A]/40 shadow-inner">
            <Heart
              className="w-10 h-10 text-[#762E43] fill-[#762E43]/85 animate-heart-glow"
              strokeWidth={1.5}
            />
            <span
              aria-hidden="true"
              className="absolute -top-1 -right-1 text-xs"
            >
              ✨
            </span>
          </div>
        </div>

        {/* Small introductory text */}
        <p className="font-romantic-italic text-lg sm:text-xl text-[#762E43] tracking-wide mb-3">
          {APOLOGY_DATA.intro.subtitle}
        </p>

        {/* Main Heading */}
        <h1 className="font-serif-heading text-4xl sm:text-5xl md:text-6xl font-normal text-[#3C2930] mb-4 tracking-tight leading-tight">
          Hey, my <span className="text-[#762E43] italic font-medium">Pookie</span>...
        </h1>

        {/* Subheading */}
        <p className="text-[#806B70] text-base sm:text-lg md:text-xl font-light max-w-lg mx-auto mb-8 leading-relaxed">
          {APOLOGY_DATA.intro.subheading}
        </p>

        {/* Decorative divider with miniature heart */}
        <div className="flex items-center justify-center gap-3 mb-10" aria-hidden="true">
          <span className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#C6A58A]" />
          <Heart className="w-3.5 h-3.5 text-[#D9A7AE] fill-[#D9A7AE]" />
          <span className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#C6A58A]" />
        </div>

        {/* Interactive Button */}
        <div>
          <button
            onClick={handleClick}
            type="button"
            className="btn-burgundy px-5 py-3 sm:px-10 sm:py-4 rounded-full font-medium text-[13px] sm:text-base md:text-lg cursor-pointer inline-flex items-center justify-center gap-2 group transition-all duration-300 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#762E43] focus-visible:ring-offset-2"
          >
            <span>{APOLOGY_DATA.intro.cta}</span>
            <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D9A7AE] fill-[#D9A7AE] group-hover:scale-125 transition-transform shrink-0" />
          </button>
        </div>
      </div>
    </header>
  );
};
