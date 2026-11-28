import React from 'react';
import { Heart, Sparkles } from 'lucide-react';
import { APOLOGY_DATA } from '../utils/apologyData';
import bandarImg from '../assets/bandar-sorry.png';

export const BandarApologySection: React.FC = () => {
  return (
    <section
      id="bandar-apology"
      className="relative w-full max-w-6xl mx-auto px-4 py-16 sm:py-24 z-10 scroll-mt-10"
    >
      <div className="text-center mb-12 sm:mb-16">
        <span className="font-romantic-italic text-lg text-[#762E43] tracking-wide inline-flex items-center gap-1.5">
          <Heart className="w-3.5 h-3.5 fill-[#762E43]" />
          A sincere apology from the bottom of my heart
          <Heart className="w-3.5 h-3.5 fill-[#762E43]" />
        </span>
        <h2 className="font-serif-heading text-3xl sm:text-4xl md:text-5xl text-[#3C2930] mt-2">
          {APOLOGY_DATA.apology.heading}
        </h2>
        <div className="h-[2px] w-20 bg-gradient-to-r from-transparent via-[#C6A58A] to-transparent mx-auto mt-4" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Boyfriend's personal photo holding ears with floating badges */}
        <div className="lg:col-span-5 flex justify-center order-1">
          <div className="relative w-full max-w-[340px] sm:max-w-[380px]">
            {/* Background luxury glow */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-[#D9A7AE]/30 to-[#C6A58A]/30 rounded-3xl blur-2xl -z-10"
            />

            {/* Photo frame container */}
            <div className="relative glass-card p-3 sm:p-4 rounded-[32px] border-2 border-white/80 shadow-2xl overflow-visible bg-gradient-to-b from-white/60 via-white/40 to-[#E8D5C4]/30">
              <div className="relative w-full aspect-[9/14] sm:aspect-[3/4.6] rounded-[24px] overflow-hidden bg-gradient-to-t from-[#E8D5C4]/60 via-[#F8F0E7]/40 to-transparent flex items-end justify-center">
                <img
                  src={bandarImg}
                  alt="Bandar holding his ears and saying sorry to Nisha"
                  className="w-full h-full object-contain object-bottom filter drop-shadow-md transition-transform duration-500 hover:scale-[1.02]"
                  loading="eager"
                  onError={(e) => {
                    // Fallback to public asset if needed
                    const target = e.target as HTMLImageElement;
                    if (!target.src.includes('WhatsApp_Image')) {
                      target.src = '/assets/aistudio/WhatsApp_Image_2026-11-28_at_11.19.45_AM-removebg-preview_2b4369f1.png';
                    }
                  }}
                />
              </div>

              {/* Floating badges around the photo */}
              {/* Badge 1: Top-Left */}
              <div className="absolute -top-3 left-0 sm:-left-4 glass-pill px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-medium text-[#762E43] flex items-center gap-1.5 shadow-lg border border-white animate-float-gentle select-none">
                <span>🐒</span>
                <span>Your guilty Bandar</span>
              </div>

              {/* Badge 2: Top-Right */}
              <div
                className="absolute top-2 right-0 sm:-right-4 glass-pill px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-medium text-[#3C2930] flex items-center gap-1.5 shadow-lg border border-white animate-float-gentle select-none"
                style={{ animationDelay: '1.2s' }}
              >
                <span>🙈</span>
                <span>Pookie's certified idiot</span>
              </div>

              {/* Badge 3: Bottom-Left */}
              <div
                className="absolute -bottom-2 left-1 sm:-left-3 glass-pill px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-medium text-[#762E43] flex items-center gap-1.5 shadow-lg border border-white animate-float-gentle select-none"
                style={{ animationDelay: '2.4s' }}
              >
                <Sparkles className="w-3 h-3 text-[#C6A58A]" />
                <span>Currently regretting everything</span>
              </div>

              {/* Badge 4: Bottom-Right */}
              <div
                className="absolute bottom-8 right-1 sm:-right-3 glass-pill px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-medium text-[#762E43] flex items-center gap-1.5 shadow-lg border border-[#C6A58A]/50 animate-float-gentle select-none"
                style={{ animationDelay: '3.6s' }}
              >
                <Heart className="w-3 h-3 text-[#D9A7AE] fill-[#D9A7AE]" />
                <span>Please forgive this cute fool</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Heartfelt Apology Message */}
        <div className="lg:col-span-7 order-2">
          <div className="glass-card p-6 sm:p-8 md:p-10 border border-white/70 shadow-xl relative">
            {/* Subtle decorative stamp */}
            <div
              aria-hidden="true"
              className="absolute top-4 right-4 text-[#C6A58A]/30 select-none pointer-events-none"
            >
              <Heart className="w-12 h-12 stroke-[1]" />
            </div>

            <div className="space-y-4 sm:space-y-5 text-[#3C2930] leading-relaxed text-base sm:text-lg">
              <p className="font-serif-heading text-xl sm:text-2xl text-[#762E43] font-medium">
                {APOLOGY_DATA.apology.paragraphs[0]}
              </p>

              <p className="text-[#3C2930]/90">
                {APOLOGY_DATA.apology.paragraphs[1]}
              </p>

              <p className="text-[#3C2930]/90">
                {APOLOGY_DATA.apology.paragraphs[2]}
              </p>

              <div className="p-4 rounded-xl bg-white/40 border border-[#C6A58A]/30 shadow-sm">
                <p className="font-serif-heading text-[#762E43] font-medium italic text-lg sm:text-xl">
                  "{APOLOGY_DATA.apology.paragraphs[3]}"
                </p>
                <p className="font-romantic-italic text-lg text-[#762E43] mt-1 font-semibold">
                  {APOLOGY_DATA.apology.paragraphs[4]}
                </p>
              </div>

              <p className="text-[#3C2930]/90">
                {APOLOGY_DATA.apology.paragraphs[5]}
              </p>

              <p className="text-[#762E43] font-medium pt-2 border-t border-[#C6A58A]/30">
                {APOLOGY_DATA.apology.paragraphs[6]}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
