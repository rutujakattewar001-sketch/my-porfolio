import React from 'react';
import { motion } from 'framer-motion';

const experiences = [
  {
    id: 1,
    title: 'Digital Marketing Executive',
    company: 'Synture Solutions Pvt. Ltd.',
    date: '2026 - Present',
    description: 'Gaining practical experience in implementing digital marketing strategies and strengthening professional expertise. Developing strong communication, analytical, and technical skills while focusing on brand growth.',
    techs: ['Canva', 'Google Analytics', 'HubSpot']
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-slate-900/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-100 text-center">
            <span className="text-red-500 font-mono text-xl mr-2 flex items-center justify-center mb-2">04.</span>
            Where I've Worked
          </h2>
        </motion.div>

        <div className="relative border-l border-slate-700 ml-4 md:ml-0 md:pl-0">
          {/* Vertical line adjustment for desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-slate-700 transform -translate-x-1/2" />

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative mb-12 flex flex-col md:flex-row ${
                index % 2 === 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute -left-[21px] md:left-1/2 md:-ml-[9px] top-1 w-4 h-4 rounded-full bg-slate-900 border-2 border-red-500 z-10" />

              <div className={`pl-8 md:pl-0 w-full md:w-1/2 ${
                index % 2 === 0 ? 'md:pl-12' : 'md:pr-12 md:text-right'
              }`}>
                <h3 className="text-xl font-bold text-slate-200">
                  {exp.title}{' '}
                  <span className="text-red-500">@ {exp.company}</span>
                </h3>
                <p className="text-sm font-mono text-slate-400 mt-1 mb-4">{exp.date}</p>
                <div className={`bg-slate-800 p-6 rounded-lg shadow-lg ${
                    index % 2 === 0 ? '' : 'md:text-right'
                }`}>
                  <p className="text-slate-300 text-sm leading-relaxed mb-4">
                    {exp.description}
                  </p>
                  <ul className={`flex flex-wrap gap-2 font-mono text-xs text-red-600 ${
                    index % 2 === 0 ? '' : 'md:justify-end'
                  }`}>
                    {exp.techs.map((tech, i) => (
                      <li key={i} className="bg-red-500/10 px-2 py-1 rounded">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
