import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiArrowUp } from 'react-icons/fi';

import Loader from './components/Loader';
import CustomCursor from './components/CustomCursor';
import BackgroundBlobs from './components/BackgroundBlobs';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [theme, setTheme] = useState(() => {
    // Check local storage or system preferences
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) return savedTheme;
    return 'dark'; // Default to dark premium
  });
  
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Sync theme class with HTML element
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Track scroll position for progress bar and scroll-to-top button
  useEffect(() => {
    const handleScroll = () => {
      // Calculate scroll progress percent
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      }

      // Show/hide scroll-to-top button
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Custom Mouse Cursor follower */}
      <CustomCursor />

      {/* Screen Loader Page */}
      <AnimatePresence mode="wait">
        {isLoading && <Loader onFinishLoading={() => setIsLoading(false)} />}
      </AnimatePresence>

      {/* Main Layout Container */}
      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative min-h-screen text-slate-100 dark:text-slate-100 light:text-slate-900"
        >
          {/* Scroll progress bar */}
          <div className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-purple-500 via-fuchsia-500 to-indigo-500 z-50 transition-all duration-75" style={{ width: `${scrollProgress}%` }} />

          {/* Floating Neon Background Blobs */}
          <BackgroundBlobs />

          {/* Header Navigation */}
          <Navbar theme={theme} toggleTheme={toggleTheme} />

          {/* Layout Content */}
          <main className="relative z-10">
            <Hero />
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
              <About />
              <Skills />
              <Experience />
              <Projects />
              <Certifications />
              <Education />
              <Contact />
            </div>
          </main>

          {/* Footer */}
          <Footer />

          {/* Scroll-to-Top Floating Button */}
          <AnimatePresence>
            {showScrollTop && (
              <motion.button
                initial={{ opacity: 0, scale: 0.5, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.5, y: 30 }}
                onClick={handleScrollToTop}
                className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-[0_0_15px_rgba(168,85,247,0.4)] hover:shadow-[0_0_25px_rgba(168,85,247,0.6)] cursor-pointer transition-all duration-300"
                aria-label="Scroll to Top"
              >
                <FiArrowUp className="w-5 h-5" />
              </motion.button>
            )}
          </AnimatePresence>

        </motion.div>
      )}
    </>
  );
}
