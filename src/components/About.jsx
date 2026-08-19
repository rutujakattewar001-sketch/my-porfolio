import React from 'react';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-100">
            <span className="text-red-500 font-mono text-xl mr-2">01.</span>
            About Me
          </h2>
          <div className="h-px bg-slate-800 flex-1 ml-4 max-w-xs" />
        </motion.div>

        <div className="grid md:grid-cols-5 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:col-span-3 space-y-6 text-slate-400 text-lg leading-relaxed"
          >
            <p>
              I’m Rutuja Kattewar, a passionate Digital Marketing Executive with a Master of Business Administration (MBA) specializing in Marketing, completed in 2026. I have developed strong communication, analytical, and technical skills, along with a keen interest in digital marketing and brand growth.
            </p>
            <p>
              I have hands-on experience with various digital marketing tools and platforms, including Canva, Google Analytics, HubSpot, and other marketing technologies. Currently, I am working as a Digital Marketing Executive at Synture Solutions Pvt. Ltd., where I am gaining practical experience in implementing digital marketing strategies and strengthening my professional expertise. I am a motivated and adaptable professional who is eager to learn, take on new challenges, and contribute creatively to the growth of an organization.
            </p>

          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="md:col-span-2 relative group"
          >
            {/* Tilt/Parallax Container */}
            <div className="relative w-full max-w-[300px] mx-auto aspect-square rounded-2xl transition-transform duration-300 group-hover:-translate-y-2 group-hover:-translate-x-2">
              <div className="absolute inset-0 bg-red-500/20 rounded-2xl transform translate-x-4 translate-y-4 transition-transform duration-300 group-hover:translate-x-6 group-hover:translate-y-6 border-2 border-red-500" />
              <div className="relative w-full h-full bg-slate-800 rounded-2xl overflow-hidden z-10 grayscale group-hover:grayscale-0 transition-all duration-300">
                {/* Profile Image */}
                <img 
                  src="/profile.jpeg" 
                  alt="Rutuja Kattewar"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-red-500/20 mix-blend-multiply group-hover:opacity-0 transition-opacity duration-300" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
