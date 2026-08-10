import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const bootLogs = [
  "INITIALIZING PORTFOLIO...",
  "LOADING WEBGL SHADERS...",
  "CALIBRATING 3D ENVIRONMENT...",
  "FETCHING GITHUB DATA...",
  "MOUNTING REACT ARCHITECTURE...",
  "SYSTEM READY."
];

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [logIndex, setLogIndex] = useState(0);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(() => {
            if (onComplete) onComplete();
          }, 400);
          return 100;
        }
        const next = prev + Math.floor(Math.random() * 15) + 5;
        return next > 100 ? 100 : next;
      });
    }, 120);

    const logInterval = setInterval(() => {
      setLogIndex((prev) => (prev < bootLogs.length - 1 ? prev + 1 : prev));
    }, 300);

    return () => {
      clearInterval(progressInterval);
      clearInterval(logInterval);
    };
  }, [onComplete]);

  return (
    <motion.div
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[#03030b] text-white selection:bg-purple-500/30 overflow-hidden"
    >
      {/* Background Cyber Grid */}
      <div className="absolute inset-0 bg-cyber-grid opacity-30 pointer-events-none"></div>

      {/* Atmospheric Glow */}
      <div className="absolute w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute w-[300px] h-[300px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="relative z-10 flex flex-col items-center max-w-md w-full px-6">
        {/* Futuristic Logo Badge */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="relative mb-8"
        >
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-purple-600 via-blue-600 to-cyan-400 p-[2px] shadow-[0_0_40px_rgba(139,92,246,0.5)]">
            <div className="w-full h-full bg-[#0a0b16] rounded-2xl flex items-center justify-center">
              <span className="font-display text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
                RJ
              </span>
            </div>
          </div>
          <div className="absolute -inset-2 bg-purple-500/20 rounded-3xl blur-md -z-10 animate-pulse"></div>
        </motion.div>

        {/* Title */}
        <h1 className="font-display text-2xl font-bold tracking-wider mb-1 text-white">
          RITIK JAGNIT
        </h1>
        <p className="text-xs uppercase tracking-[0.3em] text-cyan-400 font-mono mb-8">
          Full Stack Developer
        </p>

        {/* Progress Bar Container */}
        <div className="w-full bg-[#121426] h-2 rounded-full overflow-hidden p-[1px] border border-purple-500/30 shadow-[0_0_15px_rgba(139,92,246,0.2)] mb-4">
          <motion.div
            className="h-full bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400 rounded-full"
            style={{ width: `${progress}%` }}
            transition={{ ease: "easeOut" }}
          />
        </div>

        {/* Progress % & Log Text */}
        <div className="w-full flex justify-between items-center text-xs font-mono">
          <AnimatePresence mode="wait">
            <motion.span
              key={logIndex}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.2 }}
              className="text-gray-400 tracking-wider flex items-center gap-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></span>
              {bootLogs[logIndex]}
            </motion.span>
          </AnimatePresence>
          <span className="text-purple-400 font-bold tracking-widest">{progress}%</span>
        </div>
      </div>
    </motion.div>
  );
};

export default LoadingScreen;
