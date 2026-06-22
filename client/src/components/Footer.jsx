import React from 'react';
import { Mail, ArrowUp } from 'lucide-react';
import Github from './icons/Github';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="border-t border-white/10 bg-surface-900 pt-16 pb-8 mt-24 relative overflow-hidden">
      {/* Decorative Gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[1px] bg-gradient-to-r from-transparent via-primary-500 to-transparent opacity-50"></div>

      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          {/* Logo & Description */}
          <div className="mb-8 md:mb-0 text-center md:text-left">
            <h2 className="text-3xl font-bold mb-2">
              Umesh<span className="text-blue-500">.</span>
            </h2>

            <p className="text-gray-400 text-sm max-w-xs">
              Building scalable web applications and premium digital experiences.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex space-x-6">
            <a
              href="https://github.com/umesh398"
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-300 hover:text-white hover:border-blue-500 transition-all hover:scale-110"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>

            <a
              href="mailto:sulpiumesh2@gmail.com"
              className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-300 hover:text-white hover:border-blue-500 transition-all hover:scale-110"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-sm text-gray-500">
          <p>
            © {new Date().getFullYear()} Umesh Sulpi. All rights reserved.
          </p>

          <button
            onClick={scrollToTop}
            className="mt-4 md:mt-0 flex items-center gap-2 hover:text-blue-400 transition-colors"
          >
            Back to top
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
