import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import Github from './icons/Github';
import SectionHeading from './SectionHeading';
import { useScrollReveal } from '../hooks/useScrollReveal';

const projects = [
  {
    id: 1,
    title: 'Ship Inspection Mobile App',
    description: 'A comprehensive mobile application for ship inspection management with real-time data collection, user authentication, and detailed inspection reports generation.',
    tech: ['React Native', 'Node.js', 'Express.js', 'MySQL'],
    features: ['Inspection Reports', 'User Authentication', 'Real-time Data Collection'],
    github: 'https://github.com/umesh398',
    demo: '#',
    image: 'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 2,
    title: 'Operational Dashboard System',
    description: 'A powerful operational dashboard for data analytics, reporting, and visualization with real-time metrics and comprehensive data management capabilities.',
    tech: ['React', 'Node.js', 'MySQL', 'Tailwind CSS'],
    features: ['Analytics', 'Reporting', 'Data Visualization'],
    github: 'https://github.com/umesh398',
    demo: '#',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop'
  }
];

const Projects = () => {
  const [ref, controls] = useScrollReveal();

  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6 lg:px-12">
        <SectionHeading title="Featured Projects" subtitle="My Work" />

        <div ref={ref} className="space-y-16 lg:space-y-32 mt-16">
          {projects.map((project, index) => (
            <motion.div 
              key={project.id}
              initial="hidden"
              animate={controls}
              variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay: index * 0.2 } }
              }}
              className={`flex flex-col lg:flex-row gap-8 lg:gap-16 items-center ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
            >
              
              {/* Project Image Box */}
              <div className="w-full lg:w-1/2 relative group">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary-500 to-accent-500 rounded-2xl transform rotate-2 group-hover:rotate-3 transition-transform duration-300 opacity-20 blur-xl"></div>
                <div className="relative rounded-2xl overflow-hidden border border-white/10 aspect-video glass">
                  {/* Decorative Header */}
                  <div className="h-8 bg-surface-900 border-b border-white/10 flex items-center px-4 gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  {/* Image */}
                  <div className="relative w-full h-[calc(100%-2rem)] overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover object-top opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-surface-900/40 group-hover:bg-transparent transition-colors duration-500"></div>
                  </div>
                </div>
              </div>

              {/* Project Details */}
              <div className="w-full lg:w-1/2">
                <div className="text-primary-400 font-mono text-sm mb-2 font-medium">Featured Project {String(index + 1).padStart(2, '0')}</div>
                <h3 className="text-3xl font-heading font-bold text-white mb-6 hover:text-primary-400 transition-colors cursor-pointer">
                  {project.title}
                </h3>
                
                <div className="glass p-6 md:p-8 rounded-2xl mb-6 text-gray-300 leading-relaxed shadow-xl relative z-10">
                  <p>{project.description}</p>
                </div>

                {/* Features list */}
                <div className="mb-6 flex flex-wrap gap-2">
                  {project.features.map(feature => (
                    <span key={feature} className="text-xs font-medium text-gray-400 border border-white/10 rounded-md px-2 py-1">
                      {feature}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-4 mb-8">
                  {project.tech.map(tech => (
                    <span key={tech} className="font-mono text-sm text-accent-400 font-medium">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex items-center gap-2 text-white hover:text-primary-400 transition-colors font-medium group"
                  >
                    <Github size={20} className="group-hover:-translate-y-1 transition-transform" /> GitHub
                  </a>
                  {project.demo !== '#' && (
                    <a 
                      href={project.demo} 
                      target="_blank" 
                      rel="noreferrer"
                      className="flex items-center gap-2 text-white hover:text-accent-400 transition-colors font-medium group"
                    >
                      <ExternalLink size={20} className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" /> Live Demo
                    </a>
                  )}
                </div>
              </div>

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
