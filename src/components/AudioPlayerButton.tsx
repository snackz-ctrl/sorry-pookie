import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';
import { romanticAudio } from '../utils/audioSynth';

export const AudioPlayerButton: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    setIsPlaying(romanticAudio.getIsPlaying());
  }, []);

  const handleToggle = () => {
    const nextState = romanticAudio.toggle();
    setIsPlaying(nextState);
    if (nextState) {
      romanticAudio.playChime(1.1);
    }
  };

  return (
    <button
      onClick={handleToggle}
      type="button"
      aria-label={isPlaying ? 'Mute romantic ambiance music' : 'Play romantic ambiance music'}
      className="fixed top-4 right-4 z-40 flex items-center gap-2 px-3.5 py-2 rounded-full glass-pill hover:bg-white/85 text-[#762E43] transition-all duration-300 text-xs font-medium cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#762E43]"
    >
      <Music className="w-3.5 h-3.5 text-[#C6A58A] animate-pulse" />
      <span className="hidden sm:inline">
        {isPlaying ? 'Romantic Music Playing' : 'Play Music'}
      </span>
      {isPlaying ? (
        <Volume2 className="w-4 h-4 text-[#762E43]" />
      ) : (
        <VolumeX className="w-4 h-4 text-[#806B70]" />
      )}
      {isPlaying && (
        <span className="flex items-center gap-0.5 ml-1">
          <span className="w-1 h-2 bg-[#762E43] rounded-full animate-bounce [animation-delay:-0.3s]" />
          <span className="w-1 h-3.5 bg-[#C6A58A] rounded-full animate-bounce [animation-delay:-0.15s]" />
          <span className="w-1 h-2 bg-[#762E43] rounded-full animate-bounce" />
        </span>
      )}
    </button>
  );
};
