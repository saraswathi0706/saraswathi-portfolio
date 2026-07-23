import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiDownload, FiArrowRight, FiMail, FiGithub, FiLinkedin } from 'react-icons/fi';
import profileAvatar from '../assets/profile_avatar.jpeg';

const roles = [
  'Full Stack Web Developer',
  'MERN Stack Developer',
  'Computer Science Student',
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    const activeRole = roles[roleIndex];
    
    const handleTyping = () => {
      if (!isDeleting) {
        // Typing
        setCurrentText(activeRole.substring(0, currentText.length + 1));
        setTypingSpeed(100);

        if (currentText === activeRole) {
          // Finished typing, wait before deleting
          setTypingSpeed(2000);
          setIsDeleting(true);
        }
      } else {
        // Deleting
        setCurrentText(activeRole.substring(0, currentText.length - 1));
        setTypingSpeed(50);

        if (currentText === '') {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
          setTypingSpeed(500); // Small delay before typing next word
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, roleIndex, typingSpeed]);

  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const handleDownloadResume = () => {
    window.open('/resume.html', '_blank');
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center pt-24 pb-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        
        {/* Left text column */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-purple-500/20 text-xs sm:text-sm text-purple-300 font-semibold tracking-wider uppercase">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            Open for Internships & Placements
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-black tracking-tight text-white m-0 leading-none">
            Hi, I'm{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-fuchsia-400 to-indigo-400 text-glow">
              Poosarla Saraswathi
            </span>
          </h1>

          {/* Typing Role */}
          <div className="h-10 sm:h-12 flex items-center">
            <h2 className="text-lg sm:text-2xl font-semibold font-sans text-purple-200 dark:text-purple-200 light:text-purple-700 m-0">
              I am a <span className="border-r-2 border-purple-500 pr-1 animate-pulse font-mono font-bold text-white dark:text-white light:text-purple-900">{currentText}</span>
            </h2>
          </div>

          {/* Introduction */}
          <p className="text-base sm:text-lg text-purple-200/70 dark:text-purple-200/70 light:text-gray-600 max-w-xl leading-relaxed">
            Passionate about building responsive web applications, solving real-world problems, and continuously learning modern technologies.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-4">
            <button
              onClick={handleDownloadResume}
              className="interactive-card flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-sm tracking-wider uppercase transition-all duration-300 shadow-[0_0_15px_rgba(168,85,247,0.3)] hover:shadow-[0_0_25px_rgba(168,85,247,0.5)] cursor-pointer"
            >
              <FiDownload className="w-4 h-4" /> Download Resume
            </button>
            
            <button
              onClick={() => handleScrollTo('projects')}
              className="interactive-card flex items-center justify-center gap-2 px-6 py-3 rounded-xl glass-card text-purple-200 dark:text-purple-200 light:text-purple-700 hover:text-white dark:hover:text-white hover:border-purple-400/50 text-sm font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer"
            >
              View Projects <FiArrowRight className="w-4 h-4" />
            </button>
            
            <button
              onClick={() => handleScrollTo('contact')}
              className="interactive-card flex items-center justify-center gap-2 px-6 py-3 rounded-xl glass-card text-purple-200 dark:text-purple-200 light:text-purple-700 hover:text-white dark:hover:text-white hover:border-purple-400/50 text-sm font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer"
            >
              Contact Me <FiMail className="w-4 h-4" />
            </button>
          </div>

          {/* Mini Social Indicators */}
          <div className="flex gap-4 pt-6 items-center">
            <span className="text-xs text-purple-400/50 uppercase tracking-widest font-semibold font-display">Connect:</span>
            <div className="flex gap-3">
              <a
                href="https://github.com/saraswathi0706"
                target="_blank"
                rel="noopener noreferrer"
                className="interactive-card p-2 rounded-full glass-card hover:bg-purple-500/10 text-purple-300 hover:text-white transition-colors"
                aria-label="GitHub Profile"
              >
                <FiGithub className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com/in/saraswathi-pusarla-908b302a1"
                target="_blank"
                rel="noopener noreferrer"
                className="interactive-card p-2 rounded-full glass-card hover:bg-purple-500/10 text-purple-300 hover:text-white transition-colors"
                aria-label="LinkedIn Profile"
              >
                <FiLinkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right profile picture column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
          className="lg:col-span-5 flex justify-center relative"
        >
          {/* Double glowing circle backgrounds */}
          <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/20 to-indigo-600/20 rounded-full blur-[60px] max-w-[350px] max-h-[350px] m-auto animate-pulse" />
          
          <div className="relative group">
            {/* Animated neon ring border */}
            <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-purple-500 via-fuchsia-500 to-indigo-500 opacity-60 blur-sm group-hover:opacity-100 group-hover:blur-md transition duration-1000 group-hover:duration-200 animate-spin-slow" />
            
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden border-2 border-purple-500/50 bg-[#0c0728] shadow-[0_0_50px_rgba(168,85,247,0.3)]">
              <img
                src={profileAvatar}
                alt="Poosarla Saraswathi Profile Avatar"
                className="w-full h-full object-cover transform scale-105 group-hover:scale-110 transition-transform duration-700 ease-out"
                loading="eager"
              />
              
              {/* Glass overlay highlight */}
              <div className="absolute inset-0 bg-gradient-to-t from-purple-950/40 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
