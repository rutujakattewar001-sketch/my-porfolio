import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';

export default function Hero() {
  const words = "Rutuja Kattewar".split(' ');

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-rose-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center flex flex-col items-center">
        <div className="flex-1 space-y-6 flex flex-col items-center">

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-heading font-semibold flex flex-wrap justify-center gap-x-3 md:gap-x-6">
            {words.map((word, wIdx) => (
              <span key={wIdx} className="flex">
                {word.split('').map((letter, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: (wIdx * 6 + i) * 0.1 }}
                  >
                    {letter}
                  </motion.span>
                ))}
              </span>
            ))}
          </h1>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="text-2xl md:text-4xl font-heading font-semibold text-slate-400"
          >
            Digital Marketing
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1 }}
            className="max-w-2xl text-lg text-slate-400 mx-auto leading-relaxed"
          >
            I am a passionate Digital Marketer with an MBA in Marketing and Business Development from Zeal College, Pune. I specialize in crafting data-driven SEO strategies, executing high-converting social media campaigns, and building automated funnels that drive real business growth. My goal is to help brands connect with their audiences in meaningful and measurable ways.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <a
              href="#projects"
              className="group relative inline-flex items-center gap-2 px-8 py-3 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-full overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(239,68,68,0.4)]"
            >
              <span>View My Work</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="/resume.pdf"
              download="Rutuja_Kattewar_Resume.pdf"
              className="group inline-flex items-center gap-2 px-8 py-3 bg-transparent border-2 border-slate-300 hover:border-red-500 text-white font-semibold rounded-full transition-all duration-300 hover:scale-105"
            >
              <Download className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
              <span>Resume</span>
            </a>
          </motion.div>
        </div>

        {/* Optional Right Side Graphic / Animation could go here */}
      </div>


    </section>
  );
}
