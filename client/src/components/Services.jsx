import React from 'react';
import { motion } from 'framer-motion';
import { Monitor, Layers, Smartphone, Plug, BarChart3, ArrowRight } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { useScrollReveal } from '../hooks/useScrollReveal';

const services = [
  {
    id: 1,
    title: 'Frontend Development',
    description: 'Building responsive, performant user interfaces with React, Tailwind CSS, and modern web animations.',
    icon: Monitor,
  },
  {
    id: 2,
    title: 'Full Stack Development',
    description: 'End-to-end web applications connecting robust Node.js backends with dynamic React frontends.',
    icon: Layers,
  },
  {
    id: 3,
    title: 'Responsive Web Design',
    description: 'Pixel-perfect, mobile-first designs that work beautifully and seamlessly on all screen sizes.',
    icon: Smartphone,
  },
  {
    id: 4,
    title: 'API Integration',
    description: 'RESTful API design, integration, and secure connections with third-party services and databases.',
    icon: Plug,
  },
  {
    id: 5,
    title: 'Dashboard Development',
    description: 'Data-rich admin dashboards with advanced analytics, interactive charts, and real-time updates.',
    icon: BarChart3,
  }
];

const Services = () => {
  const [ref, controls] = useScrollReveal();

  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6 lg:px-12">
        <SectionHeading title="What I Offer" subtitle="Services" center />

        <motion.div 
          ref={ref}
          initial="hidden"
          animate={controls}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mt-16"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 }
              }}
              className="glass p-8 rounded-2xl group hover:-translate-y-2 hover:bg-white/10 transition-all duration-300 relative overflow-hidden"
            >
              {/* Highlight gradient that follows hover could go here, for now simple glow */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-500 to-accent-500 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              
              <div className="w-14 h-14 rounded-full bg-primary-500/10 flex items-center justify-center text-primary-400 mb-6 group-hover:bg-primary-500 group-hover:text-white transition-colors duration-300">
                <service.icon size={28} />
              </div>
              
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary-400 transition-colors">{service.title}</h3>
              <p className="text-gray-400 leading-relaxed text-sm mb-6">{service.description}</p>
              
              <button className="flex items-center gap-2 text-sm font-medium text-white group-hover:text-accent-400 transition-colors mt-auto">
                Learn more <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
