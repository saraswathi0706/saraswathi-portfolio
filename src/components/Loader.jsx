import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Loader({ onFinishLoading }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 1500; // Total loading time in ms
    const intervalTime = 30;
    const steps = duration / intervalTime;
    const increment = 100 / steps;

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(onFinishLoading, 400); // Small delay after hitting 100%
          return 100;
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onFinishLoading]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      className="fixed inset-0 bg-[#030014] z-[9999] flex flex-col items-center justify-center pointer-events-none"
    >
      <div className="relative flex flex-col items-center">
        {/* Animated logo/initials */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="w-20 h-20 rounded-full border-2 border-purple-500/30 flex items-center justify-center relative mb-8"
        >
          {/* Pulsing ring outer */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute inset-0 rounded-full border border-purple-500/50"
          />
          
          <span className="text-2xl font-bold font-display text-white tracking-widest">PS</span>
        </motion.div>

        {/* Loading Progress Text */}
        <motion.h3 
          className="text-white font-display text-lg tracking-wider mb-2"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          Initializing Portfolio
        </motion.h3>

        {/* Loading Progress Counter */}
        <span className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-fuchsia-400 to-indigo-400 font-display mb-6">
          {Math.round(progress)}%
        </span>

        {/* Progress Bar Container */}
        <div className="w-64 h-1.5 bg-purple-950/40 rounded-full overflow-hidden border border-purple-900/20 relative shadow-inner">
          <motion.div
            className="h-full bg-gradient-to-r from-purple-500 via-fuchsia-500 to-indigo-500 rounded-full shadow-[0_0_12px_#a855f7]"
            style={{ width: `${progress}%` }}
            transition={{ ease: 'easeOut' }}
          />
        </div>
      </div>
    </motion.div>
  );
}
