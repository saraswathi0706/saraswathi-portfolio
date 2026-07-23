import React from 'react';
import { motion } from 'framer-motion';
import { FiBookOpen, FiAward, FiCode, FiBriefcase } from 'react-icons/fi';

export default function About() {
  const cards = [
    {
      icon: <FiBookOpen className="w-6 h-6 text-purple-400" />,
      title: 'Education',
      value: 'B.Tech CSE',
      description: "Vignan's Institute",
    },
    {
      icon: <FiAward className="w-6 h-6 text-fuchsia-400" />,
      title: 'Academic Grade',
      value: '8.11 CGPA',
      description: 'CSE Department',
    },
    {
      icon: <FiCode className="w-6 h-6 text-indigo-400" />,
      title: 'Projects',
      value: '4 completed',
      description: 'Web & ML systems',
    },
    {
      icon: <FiBriefcase className="w-6 h-6 text-pink-400" />,
      title: 'Internships',
      value: '2 completed',
      description: 'Web & MERN stack',
    },
  ];

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 relative">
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
            About{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400 text-glow">
              Me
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

        {/* Section Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Bio text column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-6"
          >
            <h3 className="text-xl sm:text-2xl font-semibold text-purple-200 dark:text-purple-200 light:text-purple-950 font-display">
              Transforming Ideas into Interactive Code
            </h3>
            
            <p className="text-base text-purple-200/70 dark:text-purple-200/70 light:text-gray-600 leading-relaxed">
              I am a Bachelor of Technology student specializing in **Computer Science and Engineering** at **Vignan's Institute of Information Technology, Visakhapatnam**. With an academic CGPA of **8.11**, I have built a strong foundation in core computer science principles and software development practices.
            </p>
            
            <p className="text-base text-purple-200/70 dark:text-purple-200/70 light:text-gray-600 leading-relaxed">
              My passion lies in full-stack web development, specifically within the **MERN (MongoDB, Express.js, React.js, Node.js) stack** and Python micro-frameworks like Flask. I love building responsive, user-friendly web applications that bridge elegant UI design with robust backend architecture.
            </p>
            
            <p className="text-base text-purple-200/70 dark:text-purple-200/70 light:text-gray-600 leading-relaxed">
              As an aspiring software engineer, I am dedicated to solving real-world challenges through code, writing clean and maintainable components, and staying on top of industry-standard tech trends for upcoming placements and internships.
            </p>

            {/* Quick Details List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 text-sm font-sans text-purple-300 dark:text-purple-300 light:text-purple-950">
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                <span><strong>Degree:</strong> B.Tech CSE (2023 - Present)</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                <span><strong>GPA:</strong> 8.11 CGPA</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                <span><strong>Location:</strong> Visakhapatnam, AP, India</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                <span><strong>Email:</strong> pusarlasaraswathi260@gmail.com</span>
              </div>
            </div>
          </motion.div>

          {/* Stats grid column */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4 sm:gap-6">
            {cards.map((card, idx) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: 'easeOut' }}
                className="interactive-card glass-card p-5 rounded-2xl flex flex-col justify-between hover:scale-105 border border-purple-500/10 hover:border-purple-500/35"
              >
                <div className="p-3 w-fit rounded-xl bg-purple-500/10 border border-purple-500/15 mb-4">
                  {card.icon}
                </div>
                <div>
                  <span className="text-2xl sm:text-3xl font-extrabold font-display text-white tracking-tight leading-none block mb-1.5 text-glow">
                    {card.value}
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-purple-300 dark:text-purple-300 light:text-purple-900 block mb-1">
                    {card.title}
                  </span>
                  <span className="text-[10px] sm:text-xs text-purple-400/50 dark:text-purple-400/50 light:text-gray-500 block leading-tight">
                    {card.description}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
