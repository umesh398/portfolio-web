import React from 'react';
import { motion } from 'framer-motion';
import { useScrollReveal } from '../hooks/useScrollReveal';

const SectionHeading = ({ title, subtitle, center = false }) => {
  const [ref, controls] = useScrollReveal();

  return (
    <div ref={ref} className={`mb-16 ${center ? 'text-center' : ''}`}>
      <motion.div
        initial="hidden"
        animate={controls}
        variants={{
          hidden: { opacity: 0, y: 20 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
        }}
      >
        {subtitle && (
          <span className="inline-block py-1 px-3 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm font-medium mb-4">
            {subtitle}
          </span>
        )}
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white relative inline-block">
          {title}
          <div className={`absolute -bottom-3 ${center ? 'left-1/2 -translate-x-1/2' : 'left-0'} w-1/3 h-1 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full`}></div>
        </h2>
      </motion.div>
    </div>
  );
};

export default SectionHeading;
