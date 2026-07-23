import React from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiExternalLink, FiCompass } from 'react-icons/fi';
import { FaGraduationCap } from 'react-icons/fa';

const certifications = [
  {
    title: 'Data Structures',
    issuer: 'Infosys Springboard',
    skills: ['Problem Solving', 'Data Structures', 'Algorithms'],
    color: 'from-blue-600/25 to-cyan-600/25',
    link: 'https://github.com/saraswathi0706',
  },
  {
    title: 'Python, HTML, CSS, JavaScript',
    issuer: 'Cisco NetAcad',
    skills: ['Python Programming', 'HTML5 & CSS3', 'JavaScript Essentials'],
    color: 'from-purple-600/25 to-indigo-600/25',
    link: 'https://github.com/saraswathi0706',
  },
  {
    title: 'Web Development Certificate',
    issuer: 'EduSkills',
    skills: ['Frontend Technologies', 'Web Layouts', 'Project Deployment'],
    color: 'from-fuchsia-600/25 to-pink-600/25',
    link: 'https://github.com/saraswathi0706',
  },
  {
    title: 'Web Development Course',
    issuer: 'Simplilearn',
    skills: ['Full Stack Principles', 'Backend Foundations', 'Modern JS frameworks'],
    color: 'from-purple-600/25 to-emerald-600/25',
    link: 'https://github.com/saraswathi0706',
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-display font-bold text-white m-0"
          >
            Certifications &{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400 text-glow">
              Achievements
            </span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-purple-500 to-indigo-500 mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Grid layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.title + cert.issuer}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: 'easeOut' }}
              className="interactive-card glass-card p-6 rounded-2xl border border-purple-500/10 hover:border-purple-500/30 flex flex-col justify-between"
            >
              <div>
                {/* Visual Glow Header */}
                <div className={`w-full h-2 bg-gradient-to-r ${cert.color} rounded-full mb-6`} />
                
                {/* Icon & Issuer */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] sm:text-xs font-mono font-bold text-purple-300 dark:text-purple-300 light:text-purple-800 uppercase tracking-widest bg-purple-500/10 px-2.5 py-1 rounded-md border border-purple-500/15">
                    {cert.issuer}
                  </span>
                  <div className="p-2 bg-purple-500/10 border border-purple-500/20 rounded-xl text-purple-400">
                    <FiAward className="w-5 h-5 text-glow animate-pulse" />
                  </div>
                </div>

                {/* Course/Certificate Title */}
                <h3 className="text-base sm:text-lg font-bold font-display text-white mb-4 tracking-wide leading-snug">
                  {cert.title}
                </h3>

                {/* Skills tags */}
                <div className="flex flex-wrap gap-1 mb-6">
                  {cert.skills.map((s) => (
                    <span
                      key={s}
                      className="px-2 py-0.5 rounded text-[10px] font-medium bg-purple-950/20 dark:bg-purple-950/30 border border-purple-500/5 text-purple-300"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Verify Link */}
              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="interactive-card flex items-center justify-center gap-1.5 w-full py-2 rounded-xl border border-purple-500/10 hover:border-purple-500/30 bg-[#0d072b]/40 hover:bg-purple-500/10 text-xs sm:text-sm font-semibold text-purple-300 hover:text-white transition-all mt-auto"
              >
                <FiExternalLink className="w-3.5 h-3.5" /> Verify Credential
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
