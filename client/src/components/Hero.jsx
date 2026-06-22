import React from 'react';
import { motion } from 'framer-motion';
import { Download, ArrowRight, Mail, ChevronDown } from 'lucide-react';
import { useTypingEffect } from '../hooks/useTypingEffect';
import ParticleField from './ParticleField';
import profileImg from '../assets/umesh.png';

const Hero = () => {
  const { text: typedText, typing } = useTypingEffect([
    'Full Stack Developer',
    'React Developer',
    'JavaScript Enthusiast',
    'Problem Solver'
  ]);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 aurora-bg z-0 opacity-50"></div>
      <ParticleField />
      
      <div className="container mx-auto px-6 lg:px-12 relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
        
        {/* Left Content */}
        <div className="flex-1 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold mb-4 leading-tight">
              Transforming Ideas Into <br className="hidden md:block" />
              <span className="gradient-text glow-blue">Powerful Digital Experiences</span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="h-10 md:h-12 mb-8"
          >
            <p className="text-xl md:text-2xl text-gray-300 font-medium">
              I am a <span className="text-primary-400 font-bold">{typedText}</span>
              <span className={`inline-block w-1 h-6 md:h-7 ml-1 bg-primary-400 align-middle ${typing ? 'opacity-100' : 'animate-pulse'}`}></span>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
          >
            <button 
              onClick={scrollToProjects}
              className="w-full sm:w-auto px-8 py-3 rounded-full bg-gradient-to-r from-primary-600 to-accent-600 text-white font-medium hover:shadow-[0_0_20px_rgba(139,92,246,0.5)] transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-2"
            >
              View Projects <ArrowRight size={18} />
            </button>
            
            <a 
              href="/resume.pdf" 
              download
              className="w-full sm:w-auto px-8 py-3 rounded-full glass hover:bg-white/10 text-white font-medium transition-all duration-300 flex items-center justify-center gap-2 border border-white/20 hover:border-primary-500"
            >
              Resume <Download size={18} />
            </a>

            <button 
              onClick={scrollToContact}
              className="w-full sm:w-auto px-8 py-3 rounded-full glass hover:bg-white/10 text-white font-medium transition-all duration-300 flex items-center justify-center gap-2 border border-white/20 hover:border-accent-500"
            >
              Contact Me <Mail size={18} />
            </button>
          </motion.div>
        </div>

        {/* Right Content - Profile */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 1, type: "spring" }}
          className="flex-1 flex justify-center lg:justify-end relative"
        >
          {/* Glowing Ring Container */}
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full flex items-center justify-center animate-float">
            {/* Animated border */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary-500 via-transparent to-accent-500 animate-[spin_4s_linear_infinite] opacity-50 blur-md"></div>
            <div className="absolute inset-1 rounded-full bg-gradient-to-tr from-accent-500 via-transparent to-primary-500 animate-[spin_5s_linear_infinite_reverse] opacity-50 blur-sm"></div>
            
            {/* Inner Content (Profile Avatar) */}
            <div className="absolute inset-2 rounded-full bg-surface-800 flex items-center justify-center overflow-hidden border border-white/10 shadow-2xl z-10">
              <img 
                src={profileImg} 
                alt="Umesh Sulpi" 
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Floating Badges */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute -top-4 -left-8 glass px-4 py-2 rounded-xl text-sm font-medium border-primary-500/30 z-20"
            >
              🚀 MERN Stack
            </motion.div>
            
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute top-1/2 -right-12 glass px-4 py-2 rounded-xl text-sm font-medium border-accent-500/30 z-20"
            >
              💻 Problem Solver
            </motion.div>
            
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 left-1/2 -translate-x-1/2 glass px-4 py-2 rounded-xl text-sm font-medium z-20 whitespace-nowrap"
            >
              ✨ 3+ Projects
            </motion.div>
          </div>
        </motion.div>

      </div>

      {/* Scroll Down Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
      >
        <span className="text-xs text-gray-400 mb-2 tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-primary-400"
        >
          <ChevronDown size={24} />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
