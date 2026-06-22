import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FolderOpen, Briefcase, Code2, Clock } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const statsData = [
  { id: 1, label: 'Projects Completed', value: 3, suffix: '+', icon: FolderOpen },
  { id: 2, label: 'Months Experience', value: 6, suffix: '+', icon: Briefcase },
  { id: 3, label: 'Technologies', value: 10, suffix: '+', icon: Code2 },
  { id: 4, label: 'Hours Coding', value: 500, suffix: '+', icon: Clock },
];

const Counter = ({ end, duration = 2, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const [ref, controls] = useScrollReveal(0.5);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    // Only way to read state inside framer-motion controls cleanly is to use an effect watching it
    // But we'll just use a simple IntersectionObserver logic here attached to the scroll reveal
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasStarted) {
          setHasStarted(true);
          let startTimestamp = null;
          const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
            setCount(Math.floor(progress * end));
            if (progress < 1) {
              window.requestAnimationFrame(step);
            }
          };
          window.requestAnimationFrame(step);
        }
      },
      { threshold: 0.5 }
    );

    const currentRef = document.getElementById(`counter-${end}`);
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, [end, duration, hasStarted]);

  return (
    <span id={`counter-${end}`} ref={ref}>
      {count}{suffix}
    </span>
  );
};

const Stats = () => {
  const [ref, controls] = useScrollReveal();

  return (
    <section className="py-20 relative border-y border-white/5 bg-surface-800/50">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div 
          ref={ref}
          initial="hidden"
          animate={controls}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
          }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4"
        >
          {statsData.map((stat) => (
            <motion.div 
              key={stat.id}
              variants={{
                hidden: { opacity: 0, scale: 0.5 },
                visible: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 100 } }
              }}
              className="flex flex-col items-center justify-center text-center p-6 glass rounded-2xl hover:border-primary-500/50 transition-colors group"
            >
              <div className="mb-4 text-gray-400 group-hover:text-primary-400 transition-colors">
                <stat.icon size={32} strokeWidth={1.5} />
              </div>
              <h4 className="text-4xl md:text-5xl font-heading font-bold text-white mb-2">
                <Counter end={stat.value} suffix={stat.suffix} />
              </h4>
              <p className="text-sm font-medium text-gray-400 uppercase tracking-wider">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Stats;
