import { useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { toggleAmbientAudio } from '../utils/sounds';

const AudioVisualizer = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  const handleToggle = () => {
    const active = toggleAmbientAudio();
    setIsPlaying(active);
  };

  return (
    <button
      onClick={handleToggle}
      aria-label="Toggle Ambient Sci-Fi Audio"
      title={isPlaying ? "Mute Ambient Synth" : "Play Ambient Cyber Synth"}
      className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0a0b16] border border-purple-500/30 hover:border-cyan-400 text-gray-300 hover:text-white transition-all shadow-md group"
    >
      {isPlaying ? (
        <>
          <Volume2 className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          {/* Animated Equalizer Bars */}
          <div className="flex items-end gap-[2px] h-3.5 w-4">
            <motion.span
              animate={{ height: ['20%', '100%', '40%'] }}
              transition={{ repeat: Infinity, duration: 0.5, ease: 'linear' }}
              className="w-1 bg-purple-400 rounded-full"
            />
            <motion.span
              animate={{ height: ['80%', '30%', '90%'] }}
              transition={{ repeat: Infinity, duration: 0.4, ease: 'linear' }}
              className="w-1 bg-cyan-400 rounded-full"
            />
            <motion.span
              animate={{ height: ['40%', '90%', '20%'] }}
              transition={{ repeat: Infinity, duration: 0.6, ease: 'linear' }}
              className="w-1 bg-blue-400 rounded-full"
            />
          </div>
        </>
      ) : (
        <>
          <VolumeX className="w-3.5 h-3.5 text-gray-500 group-hover:text-purple-400 transition-colors" />
          <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest hidden sm:inline">
            Synth FX
          </span>
        </>
      )}
    </button>
  );
};

export default AudioVisualizer;
