import React from 'react';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { SiCodechef } from 'react-icons/si';

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-purple-500/10 bg-[#030014]/80 py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-500">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand/Signature */}
        <div className="text-center md:text-left">
          <span className="font-display font-extrabold text-xl tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">
            Poosarla Saraswathi
          </span>
          <p className="text-xs text-purple-400/50 mt-1 font-sans font-medium">
            Full Stack Developer | B.Tech Computer Science student
          </p>
        </div>

        {/* Copyright */}
        <div className="text-center text-xs text-purple-300/40 font-medium font-sans">
          Copyright &copy; 2026 Poosarla Saraswathi. All Rights Reserved.
        </div>

        {/* Social Icons */}
        <div className="flex gap-4">
          <a
            href="https://github.com/saraswathi0706"
            target="_blank"
            rel="noopener noreferrer"
            className="interactive-card p-2.5 rounded-full glass-card hover:bg-purple-500/10 text-purple-300 hover:text-white transition-colors"
            aria-label="GitHub"
          >
            <FiGithub className="w-4 h-4" />
          </a>
          <a
            href="https://linkedin.com/in/saraswathi-pusarla-908b302a1"
            target="_blank"
            rel="noopener noreferrer"
            className="interactive-card p-2.5 rounded-full glass-card hover:bg-purple-500/10 text-purple-300 hover:text-white transition-colors"
            aria-label="LinkedIn"
          >
            <FiLinkedin className="w-4 h-4" />
          </a>
          <a
            href="https://www.codechef.com/users/saraswathi766"
            target="_blank"
            rel="noopener noreferrer"
            className="interactive-card p-2.5 rounded-full glass-card hover:bg-purple-500/10 text-purple-300 hover:text-white transition-colors"
            aria-label="CodeChef"
          >
            <SiCodechef className="w-4 h-4" />
          </a>
          <a
            href="mailto:pusarlasaraswathi260@gmail.com"
            className="interactive-card p-2.5 rounded-full glass-card hover:bg-purple-500/10 text-purple-300 hover:text-white transition-colors"
            aria-label="Email"
          >
            <FiMail className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
