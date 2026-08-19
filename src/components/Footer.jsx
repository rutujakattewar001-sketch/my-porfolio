import React from 'react';
import { Github, Twitter, Linkedin, ChevronUp } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 py-8 border-t border-slate-900 text-center relative">
      <div className="max-w-7xl mx-auto px-4 flex flex-col items-center">
        
        {/* Back to top button */}
        <button
          onClick={scrollToTop}
          className="absolute -top-6 left-1/2 -translate-x-1/2 p-3 bg-slate-900 border border-slate-800 rounded-full text-slate-400 hover:text-red-500 hover:border-red-500 hover:-translate-y-2 transition-all duration-300 shadow-lg"
          aria-label="Scroll to top"
        >
          <ChevronUp className="w-6 h-6" />
        </button>

        <div className="flex justify-center gap-6 mb-6 pt-4">
          <a href="#" className="text-slate-500 hover:text-red-500 hover:-translate-y-1 transition-all">
            <Github className="w-5 h-5" />
          </a>
          <a href="#" className="text-slate-500 hover:text-red-500 hover:-translate-y-1 transition-all">
            <Linkedin className="w-5 h-5" />
          </a>
          <a href="#" className="text-slate-500 hover:text-red-500 hover:-translate-y-1 transition-all">
            <Twitter className="w-5 h-5" />
          </a>
        </div>
        <p className="text-slate-500 text-sm font-mono">
          Built with React & Tailwind CSS. <br className="md:hidden"/> Designed by <a href="#" className="hover:text-red-500 transition-colors">Rutuja Kattewar</a>.
        </p>
      </div>
    </footer>
  );
}
