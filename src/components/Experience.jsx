import React from 'react';
import { motion } from 'framer-motion';
import { FiBriefcase, FiCalendar, FiMapPin } from 'react-icons/fi';
import { FaLaptopCode } from 'react-icons/fa';

const experiences = [
  {
    role: 'MERN Stack Intern',
    company: 'Council for Skills and Competencies (CSC India) under APSCHE',
    period: 'May 2026 – June 2026',
    icon: <FaLaptopCode className="w-5 h-5" />,
    color: 'from-purple-500 to-indigo-500',
    details: [
      'Built full-stack web applications using the MERN (MongoDB, Express.js, React, Node.js) stack.',
      'Developed secure and efficient REST APIs for user authentication and data management.',
      'Implemented full CRUD operations with React state hooks and backend route controllers.',
      'Designed dynamic web interfaces and integrated MongoDB databases with Mongoose schemas.',
    ],
  },
  {
    role: 'Web Developer Intern',
    company: 'Vault of Codes',
    period: 'June 2025 – July 2025',
    icon: <FiBriefcase className="w-5 h-5" />,
    color: 'from-fuchsia-500 to-pink-500',
    details: [
      'Developed responsive, cross-browser compatible web pages using HTML5, CSS3, and JavaScript.',
      'Collaborated closely with designers to improve general user interface (UI) and user experience (UX) aesthetics.',
      'Utilized Git and GitHub for team version control, code merges, and issue tracking workflows.',
      'Learned best practices for semantic markups, CSS animations, and site responsiveness.',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-4xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-display font-bold text-white m-0"
          >
            Work{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400 text-glow">
              Experience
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

        {/* Timeline container */}
        <div className="relative border-l border-purple-500/20 pl-6 sm:pl-10 ml-4 sm:ml-6 space-y-16">
          {experiences.map((exp, idx) => (
            <div key={exp.role} className="relative">
              {/* Timeline marker/node */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`absolute -left-[38px] sm:-left-[54px] top-1 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-r ${exp.color} p-[2px] flex items-center justify-center shadow-[0_0_15px_rgba(168,85,247,0.4)] z-10 text-white`}
              >
                <div className="w-full h-full rounded-full bg-[#0d072b] flex items-center justify-center">
                  {exp.icon}
                </div>
              </motion.div>

              {/* Experience Details Card */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: idx * 0.15, ease: 'easeOut' }}
                className="interactive-card glass-card p-6 sm:p-8 rounded-2xl border border-purple-500/10 hover:border-purple-500/25 relative"
              >
                {/* Meta details */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-purple-500/10 pb-4 mb-4">
                  <div>
                    <h3 className="text-xl font-bold font-display text-white mb-1 tracking-wide">
                      {exp.role}
                    </h3>
                    <h4 className="text-purple-300 dark:text-purple-300 light:text-purple-800 text-sm font-semibold">
                      {exp.company}
                    </h4>
                  </div>
                  
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/15 text-xs text-purple-300 font-mono font-medium">
                    <FiCalendar className="w-3.5 h-3.5" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                {/* Bullets */}
                <ul className="space-y-3.5 pl-0 m-0 list-none text-purple-200/80 dark:text-purple-200/80 light:text-gray-600 text-sm sm:text-base">
                  {exp.details.map((detail, dIdx) => (
                    <li key={dIdx} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-2 shrink-0 shadow-[0_0_8px_rgba(168,85,247,0.5)]" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
