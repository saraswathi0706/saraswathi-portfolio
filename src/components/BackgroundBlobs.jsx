import React from 'react';

export default function BackgroundBlobs() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10 transition-colors duration-500">
      {/* Dark mode background gradient overlay */}
      <div className="absolute inset-0 bg-[#030014] opacity-100 transition-opacity duration-500 dark:block hidden" />
      
      {/* Light mode background gradient overlay */}
      <div className="absolute inset-0 bg-[#faf5ff] opacity-100 transition-opacity duration-500 dark:hidden block" />

      {/* Blob 1: Top Left - Purple */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] rounded-full bg-purple-600/15 dark:bg-purple-600/20 blur-[100px] md:blur-[140px] animate-blob-float" />
      
      {/* Blob 2: Bottom Right - Indigo/Violet */}
      <div className="absolute bottom-[-10%] right-[-10%] w-[55vw] h-[55vw] max-w-[700px] max-h-[700px] rounded-full bg-indigo-600/10 dark:bg-indigo-600/15 blur-[120px] md:blur-[160px] animate-blob-float-reverse" />
      
      {/* Blob 3: Middle Left - Pink/Magenta */}
      <div className="absolute top-[40%] right-[15%] w-[35vw] h-[35vw] max-w-[450px] max-h-[450px] rounded-full bg-pink-500/5 dark:bg-pink-500/10 blur-[90px] md:blur-[120px] animate-blob-float" />
      
      {/* Subtle Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
    </div>
  );
}
