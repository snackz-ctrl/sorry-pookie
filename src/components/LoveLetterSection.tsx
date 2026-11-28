import React from 'react';
import { Heart, Feather, Sparkles } from 'lucide-react';
import { APOLOGY_DATA } from '../utils/apologyData';
import { romanticAudio } from '../utils/audioSynth';

interface Props {
  onReadPromises: () => void;
}

export const LoveLetterSection: React.FC<Props> = ({ onReadPromises }) => {
  const handlePromiseClick = () => {
    romanticAudio.playChime(1.1);
    onReadPromises();
  };

  return (
    <section
      id="love-letter"
      className="relative w-full max-w-4xl mx-auto px-4 py-16 sm:py-24 z-10 scroll-mt-10"
    >
      {/* Background romantic glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-96 bg-[#D9A7AE]/20 rounded-full blur-3xl pointer-events-none -z-10"
      />

      {/* Main Glass Letter Container */}
      <div className="glass-card p-8 sm:p-12 md:p-16 border-2 border-[#C6A58A]/40 shadow-2xl relative overflow-hidden bg-gradient-to-b from-white/60 via-white/45 to-[#F8F0E7]/60">
        {/* Subtle decorative wax seal / luxury crest */}
        <div className="flex justify-between items-start mb-8 border-b border-[#C6A58A]/30 pb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#762E43]/10 border border-[#762E43]/20 flex items-center justify-center text-[#762E43]">
              <Feather className="w-5 h-5" />
            </div>
            <div>
              <span className="font-romantic-italic text-sm text-[#762E43] tracking-widest uppercase block">
                From Bandar to Nisha
              </span>
              <span className="text-xs text-[#806B70]">A Digital Love Letter</span>
            </div>
          </div>
          <div className="flex items-center gap-1 text-[#C6A58A]">
            <Sparkles className="w-4 h-4" />
            <Heart className="w-4 h-4 fill-[#D9A7AE] text-[#D9A7AE]" />
          </div>
        </div>

        {/* Heading */}
        <h2 className="font-serif-heading text-2xl sm:text-3xl md:text-4xl text-[#762E43] mb-8 font-medium">
          {APOLOGY_DATA.letter.heading}
        </h2>

        {/* Letter Salutation */}
        <p className="font-serif-heading text-xl sm:text-2xl text-[#3C2930] mb-6 italic">
          {APOLOGY_DATA.letter.salutation}
        </p>

        {/* Letter Body */}
        <div className="space-y-4 text-[#3C2930] leading-relaxed text-base sm:text-lg font-light">
          {APOLOGY_DATA.letter.body.map((paragraph, index) => {
            const isHighlight =
              paragraph.includes('You deserve those little moments') ||
              paragraph.includes('You deserve to feel loved');
            return (
              <p
                key={index}
                className={
                  isHighlight
                    ? 'font-romantic-italic text-xl text-[#762E43] font-semibold pl-4 border-l-2 border-[#762E43]/40 my-3 py-0.5'
                    : 'text-[#3C2930]/90'
                }
              >
                {paragraph}
              </p>
            );
          })}
        </div>

        {/* Letter Signoff & Signature */}
        <div className="mt-10 pt-6 border-t border-[#C6A58A]/30 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
          <div>
            <p className="font-romantic-italic text-lg text-[#806B70]">
              {APOLOGY_DATA.letter.signoff}
            </p>
            <p className="font-serif-heading text-2xl sm:text-3xl text-[#762E43] font-medium mt-1">
              {APOLOGY_DATA.letter.signature}
            </p>
          </div>

          {/* Interactive CTA to promises */}
          <button
            onClick={handlePromiseClick}
            type="button"
            className="btn-burgundy px-6 py-3 rounded-full text-sm sm:text-base font-medium cursor-pointer inline-flex items-center gap-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#762E43]"
          >
            <span>{APOLOGY_DATA.letter.cta}</span>
            <Heart className="w-4 h-4 text-[#D9A7AE] fill-[#D9A7AE] group-hover:scale-125 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};
