import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Briefcase, Code, Award } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { useScrollReveal } from '../hooks/useScrollReveal';

const stats = [
  { label: 'Years Learning', value: '1+', icon: BookOpen },
  { label: 'Months Internship', value: '3.5', icon: Briefcase },
  { label: 'Projects Built', value: '3+', icon: Code },
  { label: 'Technologies', value: '10+', icon: Award },
];

const About = () => {
  const [ref, controls] = useScrollReveal();

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Decorative blurs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent-600/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <SectionHeading title="About Me" subtitle="My Journey" />

        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Left Text Content */}
          <motion.div 
            ref={ref}
            initial="hidden"
            animate={controls}
            variants={{
              hidden: { opacity: 0, x: -50 },
              visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } }
            }}
            className="flex-1 space-y-6"
          >
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
              I am a passionate <span className="text-white font-semibold">Full-Stack Developer</span> and TYBCA student at YCMOU, based in Mumbai, India. I focus on creating performant, scalable, and user-centric digital solutions.
            </p>
            <p className="text-gray-400 leading-relaxed">
              My journey in software development began with a deep curiosity about how applications work under the hood. Since then, I've enjoyed turning complex problems into simple, beautiful, and intuitive applications. 
            </p>
            <p className="text-gray-400 leading-relaxed">
              During my <span className="text-primary-400">3.5-month internship at Fathom Marine Consultants</span>, I gained invaluable real-world experience building mobile applications and operational dashboard systems. I learned the importance of writing clean code, rigorous testing, and clear documentation.
            </p>
            <p className="text-gray-400 leading-relaxed">
              Currently, I am looking for opportunities to contribute my skills to innovative projects while continuing to learn and grow as a developer.
            </p>
          </motion.div>

          {/* Right Stats Grid */}
          <motion.div 
            initial="hidden"
            animate={controls}
            variants={{
              hidden: { opacity: 0, x: 50 },
              visible: { 
                opacity: 1, 
                x: 0, 
                transition: { 
                  duration: 0.8, 
                  ease: "easeOut",
                  staggerChildren: 0.1
                } 
              }
            }}
            className="flex-1 grid grid-cols-2 gap-6 w-full"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 }
                }}
                className="glass p-6 rounded-2xl hover:bg-white/10 transition-colors duration-300 border border-white/5 hover:border-primary-500/30 group"
              >
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-4 text-primary-400 group-hover:scale-110 transition-transform duration-300">
                  <stat.icon size={24} />
                </div>
                <h3 className="text-3xl md:text-4xl font-bold font-heading gradient-text mb-2">{stat.value}</h3>
                <p className="text-sm text-gray-400 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
