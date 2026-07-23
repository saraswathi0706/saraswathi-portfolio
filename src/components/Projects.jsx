import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink, FiSearch } from 'react-icons/fi';

const projects = [
  {
    id: 1,
    title: 'Online Voting System',
    category: 'Web Dev',
    tech: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'PHP', 'MySQL'],
    features: [
      'Secure registration and login portal.',
      'Cryptographic-like database storage structures.',
      'Duplicate vote prevention algorithms.',
      'Interactive real-time results dashboard.',
    ],
    github: 'https://github.com/saraswathi0706',
    demo: 'https://github.com/saraswathi0706',
    gradient: 'from-violet-600/30 to-purple-600/30',
  },
  {
    id: 2,
    title: 'Smart Road Safety System',
    category: 'Web Dev',
    tech: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
    features: [
      'Interactive mapping of nearby trauma centers and hospitals.',
      'Accident-prone zone alert mechanisms.',
      'Educational road safety rules and standards catalog.',
      'Fully responsive fluid grids for mobile/tablet safety use.',
    ],
    github: 'https://github.com/saraswathi0706',
    demo: 'https://github.com/saraswathi0706',
    gradient: 'from-fuchsia-600/30 to-pink-600/30',
  },
  {
    id: 3,
    title: 'Personal Finance Tracker',
    category: 'Python',
    tech: ['Python', 'Flask', 'MySQL', 'HTML', 'CSS'],
    features: [
      'Daily income and expenditure logs.',
      'Visual breakdown graphs (income vs expense).',
      'Secure user session and login authentication.',
      'Relational database integration for historical record tracking.',
    ],
    github: 'https://github.com/saraswathi0706',
    demo: 'https://github.com/saraswathi0706',
    gradient: 'from-indigo-600/30 to-blue-600/30',
  },
  {
    id: 4,
    title: 'Loan Prediction System',
    category: 'ML/Python',
    tech: ['Python', 'Flask', 'Scikit-learn', 'MySQL', 'HTML', 'CSS'],
    features: [
      'Machine Learning classification models (predict loan approvals).',
      'Flask micro-framework backend controller integration.',
      'Data preprocessing pipelines for user applications.',
      'Responsive, interactive feedback forms for client details.',
    ],
    github: 'https://github.com/saraswathi0706',
    demo: 'https://github.com/saraswathi0706',
    gradient: 'from-purple-600/30 to-emerald-600/30',
  },
];

export default function Projects() {
  const [filter, setFilter] = useState('All');
  
  const filterOptions = ['All', 'Web Dev', 'Python', 'ML/Python'];

  const filteredProjects = projects.filter((project) => {
    if (filter === 'All') return true;
    return project.category === filter;
  });

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 relative">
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
            My Recent{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400 text-glow">
              Projects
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

        {/* Filter Navigation */}
        <div className="flex justify-center gap-3 mb-12 flex-wrap">
          <div className="glass-panel p-1 rounded-xl flex gap-1 border border-purple-500/10 flex-wrap">
            {filterOptions.map((opt) => (
              <button
                key={opt}
                onClick={() => setFilter(opt)}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg tracking-wide transition-all duration-300 cursor-pointer ${
                  filter === opt
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-[0_0_12px_rgba(168,85,247,0.3)]'
                    : 'text-purple-300 hover:text-white hover:bg-purple-950/20 light:text-gray-600 light:hover:bg-purple-100 light:hover:text-purple-800'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        {/* Grid layout of project cards */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="interactive-card glass-card rounded-2xl overflow-hidden border border-purple-500/10 hover:border-purple-500/30 flex flex-col justify-between"
              >
                {/* Visual Header / Cover mockup */}
                <div className={`h-40 bg-gradient-to-br ${project.gradient} relative flex items-center justify-center p-6 border-b border-purple-500/10`}>
                  {/* Glowing background shapes */}
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-500/20 via-transparent to-transparent blur-md" />
                  
                  {/* Simulated Abstract Tech Graphic */}
                  <div className="relative text-center z-10">
                    <span className="text-4xl font-extrabold tracking-widest text-white/20 select-none uppercase font-display block mb-1">
                      {project.category}
                    </span>
                    <span className="font-mono text-xs text-purple-300/80 font-bold bg-[#0a051d]/60 px-3 py-1 rounded-full border border-purple-500/20">
                      {project.tech[0]} + {project.tech[1]}
                    </span>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between">
                  <div>
                    {/* Project Title */}
                    <div className="flex justify-between items-start gap-4 mb-4">
                      <h3 className="text-xl font-bold font-display text-white tracking-wide">
                        {project.title}
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/15 text-[10px] sm:text-xs text-purple-300 font-semibold uppercase font-display tracking-wider">
                        {project.category}
                      </span>
                    </div>

                    {/* Features list */}
                    <ul className="space-y-2 mb-6 pl-0 list-none text-purple-200/70 dark:text-purple-200/70 light:text-gray-600 text-sm">
                      {project.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-1.5 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-[#0d072b]/80 border border-purple-500/10 text-purple-300 hover:border-purple-400/40 transition-colors"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions Links */}
                  <div className="flex items-center gap-3 border-t border-purple-500/10 pt-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="interactive-card flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-xl border border-purple-500/10 hover:border-purple-500/30 bg-[#0d072b]/40 hover:bg-purple-500/10 text-xs sm:text-sm font-semibold text-purple-300 hover:text-white transition-all"
                    >
                      <FiGithub className="w-4 h-4" /> GitHub
                    </a>
                    
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="interactive-card flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-xs sm:text-sm font-bold text-white transition-all shadow-[0_0_10px_rgba(168,85,247,0.2)] hover:shadow-[0_0_15px_rgba(168,85,247,0.4)]"
                    >
                      <FiExternalLink className="w-4 h-4" /> Live Demo
                    </a>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
