import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  SiPython, SiJavascript, SiHtml5, SiCss, SiBootstrap, SiReact, 
  SiPhp, SiFlask, SiNodedotjs, SiExpress, SiMysql, SiMongodb, 
  SiGit, SiGithub, SiC
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { FaJava, FaRegComments, FaUsers, FaLightbulb, FaRegClock } from 'react-icons/fa';

const skillCategories = [
  {
    title: 'Programming Languages',
    skills: [
      { name: 'C', icon: <SiC className="text-blue-500" />, level: 85 },
      { name: 'Python', icon: <SiPython className="text-yellow-500" />, level: 90 },
      { name: 'Java', icon: <FaJava className="text-orange-500" />, level: 80 },
      { name: 'JavaScript', icon: <SiJavascript className="text-yellow-400" />, level: 92 },
    ]
  },
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML5', icon: <SiHtml5 className="text-orange-600" />, level: 95 },
      { name: 'CSS3', icon: <SiCss className="text-blue-600" />, level: 90 },
      { name: 'Bootstrap', icon: <SiBootstrap className="text-purple-600" />, level: 85 },
      { name: 'React', icon: <SiReact className="text-cyan-400" />, level: 90 },
    ]
  },
  {
    title: 'Backend',
    skills: [
      { name: 'PHP', icon: <SiPhp className="text-indigo-400" />, level: 80 },
      { name: 'Flask', icon: <SiFlask className="text-gray-300" />, level: 75 },
      { name: 'Node.js', icon: <SiNodedotjs className="text-green-500" />, level: 88 },
      { name: 'Express.js', icon: <SiExpress className="text-gray-400" />, level: 85 },
    ]
  },
  {
    title: 'Database',
    skills: [
      { name: 'MySQL', icon: <SiMysql className="text-blue-400" />, level: 85 },
      { name: 'MongoDB', icon: <SiMongodb className="text-green-500" />, level: 88 },
    ]
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', icon: <SiGit className="text-orange-500" />, level: 90 },
      { name: 'GitHub', icon: <SiGithub className="text-white light:text-black" />, level: 92 },
      { name: 'VS Code', icon: <VscVscode className="text-blue-500" />, level: 95 },
    ]
  },
  {
    title: 'Soft Skills',
    skills: [
      { name: 'Communication', icon: <FaRegComments className="text-teal-400" />, level: 90 },
      { name: 'Teamwork', icon: <FaUsers className="text-pink-400" />, level: 95 },
      { name: 'Problem Solving', icon: <FaLightbulb className="text-amber-400" />, level: 92 },
      { name: 'Time Management', icon: <FaRegClock className="text-emerald-400" />, level: 88 },
    ]
  }
];

export default function Skills() {
  const [activeTab, setActiveTab] = useState('All');
  
  const tabs = ['All', 'Technical', 'Soft Skills'];

  const filteredCategories = skillCategories.filter(category => {
    if (activeTab === 'All') return true;
    if (activeTab === 'Technical') return category.title !== 'Soft Skills';
    if (activeTab === 'Soft Skills') return category.title === 'Soft Skills';
    return true;
  });

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 relative">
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
            My{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400 text-glow">
              Skills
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

        {/* Tab Filters */}
        <div className="flex justify-center gap-3 mb-12">
          <div className="glass-panel p-1 rounded-xl flex gap-1 border border-purple-500/10">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2 text-xs sm:text-sm font-semibold rounded-lg tracking-wide transition-all duration-300 cursor-pointer ${
                  activeTab === tab
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-[0_0_12px_rgba(168,85,247,0.3)]'
                    : 'text-purple-300 hover:text-white hover:bg-purple-950/20 light:text-gray-600 light:hover:bg-purple-100 light:hover:text-purple-800'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Grid Categories */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          {filteredCategories.map((category, catIdx) => (
            <motion.div
              layout
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: catIdx * 0.05 }}
              className="interactive-card glass-card p-6 rounded-2xl border border-purple-500/10 hover:border-purple-500/30 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-lg font-bold font-display text-white mb-6 tracking-wide border-b border-purple-500/10 pb-3 flex items-center justify-between">
                  {category.title}
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                </h3>
                
                <div className="space-y-5">
                  {category.skills.map((skill) => (
                    <div key={skill.name} className="group/item">
                      {/* Name & Percentage Info */}
                      <div className="flex justify-between items-center mb-1.5 text-sm">
                        <div className="flex items-center gap-2.5 font-medium text-purple-200 dark:text-purple-200 light:text-gray-700">
                          <span className="text-lg group-hover/item:scale-110 transition-transform duration-300">
                            {skill.icon}
                          </span>
                          <span>{skill.name}</span>
                        </div>
                        <span className="font-mono text-xs text-purple-400 font-bold dark:text-purple-400 light:text-purple-800">
                          {skill.level}%
                        </span>
                      </div>

                      {/* Progress Line */}
                      <div className="w-full h-1.5 bg-purple-950/30 dark:bg-purple-950/40 rounded-full overflow-hidden border border-purple-900/10 relative shadow-inner">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
                          className="h-full bg-gradient-to-r from-purple-500 via-fuchsia-500 to-indigo-500 rounded-full shadow-[0_0_8px_rgba(168,85,247,0.3)] group-hover/item:brightness-110 transition-all"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
