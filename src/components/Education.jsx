import React from 'react';
import { motion } from 'framer-motion';
import { FiBookOpen, FiCalendar, FiAward, FiCheckCircle } from 'react-icons/fi';
import { FaGraduationCap } from 'react-icons/fa';

const relevantCoursework = [
  'Data Structures & Algorithms',
  'Object-Oriented Programming (Java/Python)',
  'Database Management Systems (MySQL/MongoDB)',
  'Web Application Development (MERN Stack)',
  'Operating Systems & Computer Networks',
  'Software Engineering & Git workflows',
];

export default function Education() {
  return (
    <section id="education" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-4xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-display font-bold text-white m-0"
          >
            My{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400 text-glow">
              Education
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

        {/* Large Premium Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="interactive-card glass-card p-6 sm:p-10 rounded-3xl border border-purple-500/10 hover:border-purple-500/25 flex flex-col md:flex-row gap-8 items-start md:items-center relative overflow-hidden"
        >
          {/* Neon Circle Background accents */}
          <div className="absolute top-[-20%] right-[-10%] w-60 h-60 rounded-full bg-purple-600/10 blur-[50px] pointer-events-none" />

          {/* Icon Badge Column */}
          <div className="flex-shrink-0 p-5 rounded-2xl bg-gradient-to-br from-purple-500/15 to-indigo-500/15 border border-purple-500/20 text-purple-400 shadow-[0_0_20px_rgba(168,85,247,0.15)] mx-auto md:mx-0">
            <FaGraduationCap className="w-12 h-12 text-glow" />
          </div>

          {/* Details Column */}
          <div className="flex-grow space-y-4 text-center md:text-left">
            <div className="flex flex-wrap items-center justify-center md:justify-between gap-3">
              <div>
                <h3 className="text-2xl font-black font-display text-white tracking-wide leading-tight">
                  Bachelor of Technology
                </h3>
                <h4 className="text-purple-300 dark:text-purple-300 light:text-purple-800 text-base font-bold font-sans">
                  Computer Science Engineering
                </h4>
              </div>
              
              <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/15 text-xs text-purple-300 font-mono font-bold">
                <FiCalendar className="w-4 h-4" />
                <span>2023 – Present</span>
              </div>
            </div>

            <p className="text-base text-purple-200/80 dark:text-purple-200/80 light:text-gray-700 font-semibold">
              Vignan's Institute of Information Technology, Visakhapatnam
            </p>

            {/* Performance Banner */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 font-bold text-sm tracking-wide font-display mx-auto md:mx-0">
              <FiAward className="w-4 h-4 animate-bounce" />
              <span>CGPA Academic Performance: 8.11 / 10.0</span>
            </div>

            {/* Relevant Coursework Section */}
            <div className="pt-4 border-t border-purple-500/10 text-left">
              <h5 className="text-sm font-bold font-display text-white mb-3 uppercase tracking-wider flex items-center gap-2">
                <FiBookOpen className="w-4 h-4 text-purple-400" />
                Key Coursework & Competencies
              </h5>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-purple-200/70 dark:text-purple-200/70 light:text-gray-600">
                {relevantCoursework.map((course) => (
                  <div key={course} className="flex items-center gap-2">
                    <FiCheckCircle className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                    <span>{course}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
