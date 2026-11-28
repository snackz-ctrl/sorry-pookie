import React, { useState } from 'react';
import { Heart, Sparkles, Send, Copy, Check, Download } from 'lucide-react';
import confetti from 'canvas-confetti';
import { APOLOGY_DATA, formatLoveResponse } from '../utils/apologyData';
import { romanticAudio } from '../utils/audioSynth';
import { ForgivenessStatus } from '../types';

interface Props {
  status: ForgivenessStatus;
}

export const FinalRomanticSection: React.FC<Props> = ({ status }) => {
  const [loveSent, setLoveSent] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const handleSendLove = () => {
    setLoveSent(true);
    romanticAudio.playChime(1.3);

    try {
      confetti({
        particleCount: 50,
        spread: 80,
        origin: { y: 0.75 },
        colors: ['#762E43', '#D9A7AE', '#C6A58A', '#F8F0E7'],
      });
    } catch {
      // Confetti fallback
    }
  };

  const loveText = formatLoveResponse(status === 'pending' ? 'forgiven' : status);

  const handleCopyNote = async () => {
    try {
      await navigator.clipboard.writeText(loveText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
    }
  };

  const handleWhatsApp = () => {
    const encoded = encodeURIComponent(loveText);
    window.open(`https://api.whatsapp.com/send?text=${encoded}`, '_blank');
  };

  return (
    <footer
      id="final-love"
      className="relative w-full max-w-4xl mx-auto px-4 pt-16 pb-28 z-10 scroll-mt-10"
    >
      <div className="glass-card p-8 sm:p-12 md:p-16 border-2 border-[#C6A58A]/50 shadow-2xl text-center relative overflow-hidden bg-gradient-to-b from-white/60 via-white/45 to-[#F8F0E7]/70">
        {/* Subtle decorative gold heart */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#E8D5C4] to-[#F8F0E7] border border-[#C6A58A]/60 flex items-center justify-center shadow-md">
            <Heart className="w-8 h-8 text-[#C6A58A] fill-[#C6A58A]/40" />
          </div>
        </div>

        {/* Heading */}
        <h2 className="font-serif-heading text-3xl sm:text-4xl md:text-5xl text-[#762E43] font-normal mb-8">
          {APOLOGY_DATA.final.heading}
        </h2>

        {/* Final Message */}
        <div className="space-y-4 max-w-2xl mx-auto text-[#3C2930] text-lg sm:text-xl font-light leading-relaxed">
          <p>{APOLOGY_DATA.final.paragraphs[0]}</p>

          <div className="py-2 space-y-1 font-serif-heading text-xl sm:text-2xl text-[#762E43] font-medium italic">
            <p>"{APOLOGY_DATA.final.paragraphs[1]}"</p>
            <p>"{APOLOGY_DATA.final.paragraphs[2]}"</p>
            <p>"{APOLOGY_DATA.final.paragraphs[3]}"</p>
          </div>

          <p className="text-[#3C2930]/90">
            {APOLOGY_DATA.final.paragraphs[4]}
          </p>

          <p className="font-romantic-italic text-2xl sm:text-3xl text-[#762E43] font-semibold pt-4">
            {APOLOGY_DATA.final.paragraphs[5]}
          </p>

          <p className="font-serif-heading text-xl sm:text-2xl text-[#762E43] font-medium">
            {APOLOGY_DATA.final.paragraphs[6]}
          </p>
        </div>

        {/* Final Button */}
        <div className="mt-10">
          <button
            onClick={handleSendLove}
            type="button"
            className="btn-burgundy px-9 py-4 rounded-full text-lg font-medium cursor-pointer inline-flex items-center gap-2.5 shadow-xl transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#762E43]"
          >
            <span>{APOLOGY_DATA.final.cta}</span>
            <Heart className="w-5 h-5 text-[#D9A7AE] fill-[#D9A7AE]" />
          </button>
        </div>

        {/* Love sent notification & actions */}
        {loveSent && (
          <div className="mt-8 p-6 rounded-2xl bg-white/80 border border-[#C6A58A]/50 shadow-lg max-w-lg mx-auto animate-float-gentle">
            <p className="font-romantic-italic text-2xl text-[#762E43] font-semibold mb-2">
              {APOLOGY_DATA.final.confirmationText}
            </p>
            <p className="text-xs text-[#806B70] mb-4">
              Reply to your Bandar directly with a sweet note:
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={handleWhatsApp}
                type="button"
                className="btn-burgundy px-4 py-2 rounded-full text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send via WhatsApp</span>
              </button>

              <button
                onClick={handleCopyNote}
                type="button"
                className="btn-gold-outline px-4 py-2 rounded-full text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy reply note</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* Deliverable link: Standalone nisha-sorry.html */}
        <div className="mt-14 pt-8 border-t border-[#C6A58A]/30 flex flex-col sm:flex-row items-center justify-between text-xs text-[#806B70] gap-4">
          <div className="text-center sm:text-left">
            <p className="font-medium text-[#762E43]">
              Dedicated to Nisha, forever her Bandar’s Pookie ❤️
            </p>
            <p className="text-[11px] text-[#806B70]">
              Crafted with sincere remorse, love, and care.
            </p>
          </div>

          <a
            href="/nisha-sorry.html"
            download="nisha-sorry.html"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/70 hover:bg-white text-[#762E43] border border-[#C6A58A]/40 transition-colors shadow-sm"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Standalone nisha-sorry.html</span>
          </a>
        </div>
      </div>
    </footer>
  );
};
