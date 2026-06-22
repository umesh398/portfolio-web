import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { useScrollReveal } from '../hooks/useScrollReveal';

// Hardcoded skills data since backend isn't connected yet
const skillsData = [
  { name: 'HTML5', category: 'Frontend', level: 90 },
  { name: 'CSS3', category: 'Frontend', level: 85 },
  { name: 'JavaScript', category: 'Frontend', level: 80 },
  { name: 'React.js', category: 'Frontend', level: 75 },
  { name: 'Tailwind CSS', category: 'Frontend', level: 80 },
  { name: 'React Native', category: 'Frontend', level: 65 },
  { name: 'Node.js', category: 'Backend', level: 70 },
  { name: 'Express.js', category: 'Backend', level: 70 },
  { name: 'MongoDB', category: 'Database', level: 65 },
  { name: 'MySQL', category: 'Database', level: 65 },
  { name: 'Git', category: 'Tools', level: 75 },
  { name: 'GitHub', category: 'Tools', level: 80 },
  { name: 'VS Code', category: 'Tools', level: 90 },
  { name: 'Postman', category: 'Tools', level: 70 },
];

const categories = ['All', 'Frontend', 'Backend', 'Database', 'Tools'];

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [ref, controls] = useScrollReveal();

  const filteredSkills = skillsData.filter(skill => 
    activeCategory === 'All' ? true : skill.category === activeCategory
  );

  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-6 lg:px-12">
        <SectionHeading title="Technical Skills" subtitle="My Toolkit" center />

        {/* Category Filters */}
        <div ref={ref} className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category 
                  ? 'bg-primary-600 text-white shadow-[0_0_15px_rgba(124,58,237,0.4)]' 
                  : 'glass text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <motion.div 
          layout
          initial="hidden"
          animate={controls}
          variants={{
            hidden: { opacity: 0 },
            visible: { 
              opacity: 1,
              transition: { staggerChildren: 0.05 }
            }
          }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode='popLayout'>
            {filteredSkills.map((skill) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
                key={skill.name}
                className="glass p-6 rounded-2xl relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300"
              >
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/0 to-accent-500/0 group-hover:from-primary-500/10 group-hover:to-accent-500/10 transition-colors duration-500"></div>
                
                <div className="relative z-10">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold text-white">{skill.name}</h3>
                    <span className="text-xs px-2 py-1 rounded bg-white/10 text-gray-300">{skill.category}</span>
                  </div>
                  
                  {/* Progress Bar Background */}
                  <div className="h-2 w-full bg-surface-800 rounded-full overflow-hidden">
                    {/* Progress Bar Fill */}
                    <motion.div 
                      className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                    />
                  </div>
                  <div className="mt-2 text-right">
                    <span className="text-xs text-gray-500 font-medium">{skill.level}%</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
