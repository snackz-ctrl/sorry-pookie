import React, { useState } from 'react';
import { Clock, MessageCircleHeart, HeartHandshake, Sparkles, Check } from 'lucide-react';
import { APOLOGY_DATA } from '../utils/apologyData';
import { romanticAudio } from '../utils/audioSynth';

export const PromisesSection: React.FC = () => {
  const [tappedId, setTappedId] = useState<string | null>(null);

  const getIcon = (type: string) => {
    switch (type) {
      case 'clock':
        return <Clock className="w-6 h-6 text-[#762E43]" />;
      case 'message':
        return <MessageCircleHeart className="w-6 h-6 text-[#762E43]" />;
      case 'heart':
        return <HeartHandshake className="w-6 h-6 text-[#762E43]" />;
      case 'sparkles':
      default:
        return <Sparkles className="w-6 h-6 text-[#762E43]" />;
    }
  };

  const handleCardTap = (id: string) => {
    setTappedId(id);
    romanticAudio.playChime(1.15);
    setTimeout(() => {
      setTappedId(null);
    }, 1200);
  };

  return (
    <section
      id="my-promises"
      className="relative w-full max-w-6xl mx-auto px-4 py-16 sm:py-24 z-10 scroll-mt-10"
    >
      <div className="text-center mb-12 sm:mb-16">
        <span className="font-romantic-italic text-lg text-[#762E43] tracking-wide inline-flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-[#C6A58A]" />
          Intentions backed by action
          <Sparkles className="w-4 h-4 text-[#C6A58A]" />
        </span>
        <h2 className="font-serif-heading text-3xl sm:text-4xl md:text-5xl text-[#3C2930] mt-2">
          My Little Promises
        </h2>
        <p className="text-[#806B70] text-base sm:text-lg max-w-xl mx-auto mt-3">
          Words are meaningful, but keeping them is what truly counts. Here is what your Bandar promises to you:
        </p>
        <div className="h-[2px] w-20 bg-gradient-to-r from-transparent via-[#C6A58A] to-transparent mx-auto mt-4" />
      </div>

      {/* 4 Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {APOLOGY_DATA.promises.map((promise, index) => {
          const isTapped = tappedId === promise.id;
          return (
            <div
              key={promise.id}
              onClick={() => handleCardTap(promise.id)}
              className={`glass-card-interactive p-6 sm:p-8 cursor-pointer relative overflow-hidden group select-none ${
                isTapped ? 'ring-2 ring-[#C6A58A] scale-[1.01] bg-white/70' : ''
              }`}
            >
              {/* Subtle card index indicator */}
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#E8D5C4]/70 to-white/80 border border-[#C6A58A]/30 flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                  {getIcon(promise.icon)}
                </div>
                <span className="font-romantic-italic text-sm text-[#C6A58A] font-semibold tracking-wider">
                  0{index + 1}
                </span>
              </div>

              {/* Title and category */}
              <h3 className="font-serif-heading text-xl sm:text-2xl text-[#762E43] font-medium mb-1">
                {promise.title}
              </h3>
              <p className="text-xs uppercase tracking-wider text-[#806B70] font-medium mb-4">
                {promise.subtitle}
              </p>

              {/* Sincere Promise Content */}
              <p className="text-[#3C2930] text-base sm:text-lg leading-relaxed font-light">
                "{promise.promise}"
              </p>

              {/* Tap feedback indicator */}
              <div className="mt-6 pt-4 border-t border-[#C6A58A]/20 flex items-center justify-between text-xs text-[#806B70]">
                <span className="inline-flex items-center gap-1 group-hover:text-[#762E43] transition-colors">
                  <Check className="w-3.5 h-3.5 text-[#762E43]" />
                  A promise etched in stone
                </span>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity text-[#762E43] font-medium">
                  Tap to seal ♡
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
