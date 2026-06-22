import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { useScrollReveal } from '../hooks/useScrollReveal';

const experiences = [
  {
    id: 1,
    role: 'Software Development Intern',
    company: 'Fathom Marine Consultants',
    duration: '3.5 Months',
    highlights: [
      'Developed a comprehensive Ship Inspection Mobile Application',
      'Built an Operational Dashboard System for real-time analytics',
      'Integrated APIs to connect frontend with backend systems',
      'Performed rigorous testing and maintained detailed documentation'
    ]
  },
  {
    id: 2,
    role: 'Digital Examination Invigilator',
    company: 'Independent Contractor',
    duration: '3 Months',
    highlights: [
      'Managed candidate verification processes',
      'Supervised digital examinations to ensure compliance',
      'Maintained accurate records and documentation',
      'Handled operational aspects of the examination center'
    ]
  }
];

const Experience = () => {
  const [ref, controls] = useScrollReveal(0.05);

  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-6 lg:px-12">
        <SectionHeading title="Experience" subtitle="My Career Path" center />

        <div ref={ref} className="relative max-w-4xl mx-auto mt-16">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary-500 via-accent-500 to-transparent -translate-x-1/2 rounded-full hidden md:block"></div>
          
          {/* Mobile Vertical Line */}
          <div className="absolute left-8 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary-500 via-accent-500 to-transparent md:hidden rounded-full"></div>

          <div className="space-y-12 md:space-y-24">
            {experiences.map((exp, index) => (
              <motion.div 
                key={exp.id}
                initial="hidden"
                animate={controls}
                variants={{
                  hidden: { opacity: 0, y: 50 },
                  visible: { 
                    opacity: 1, 
                    y: 0, 
                    transition: { duration: 0.8, delay: index * 0.2 } 
                  }
                }}
                className={`relative flex flex-col md:flex-row ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-8 md:left-1/2 top-8 w-4 h-4 rounded-full bg-surface-900 border-2 border-primary-500 shadow-[0_0_10px_rgba(139,92,246,0.8)] -translate-x-1/2 md:-translate-x-1/2 z-10"></div>

                {/* Content Box */}
                <div className={`ml-16 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pl-12' : 'md:pr-12'}`}>
                  <div className="glass p-8 rounded-2xl border border-white/10 hover:border-primary-500/30 transition-colors duration-300 relative group overflow-hidden">
                    
                    {/* Hover Glow */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-500/0 to-accent-500/0 group-hover:from-primary-500/5 group-hover:to-accent-500/5 transition-colors duration-500"></div>
                    
                    <div className="relative z-10">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
                        <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-primary-400 transition-colors">{exp.role}</h3>
                        <span className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1 rounded-full bg-white/10 text-gray-300 whitespace-nowrap">
                          <Calendar size={12} />
                          {exp.duration}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-1 text-accent-400 font-medium mb-6 text-sm">
                        <MapPin size={14} />
                        {exp.company}
                      </div>

                      <ul className="space-y-3">
                        {exp.highlights.map((highlight, i) => (
                          <li key={i} className="flex items-start gap-3 text-gray-300 text-sm leading-relaxed">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary-500 flex-shrink-0"></span>
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
