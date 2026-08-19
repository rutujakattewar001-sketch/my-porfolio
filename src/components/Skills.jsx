import React from 'react';
import { motion } from 'framer-motion';
import { LineChart, Users, PenTool, Search, Share2, Target } from 'lucide-react';

const skills = [
  { name: 'Analytics & Tracking', icon: LineChart, techs: 'Google Analytics, Google Tag Manager, Data Analysis' },
  { name: 'CRM & Email', icon: Users, techs: 'HubSpot, Mailchimp, Salesforce, Lead Generation' },
  { name: 'Design & Content', icon: PenTool, techs: 'Canva, Adobe Creative Suite, Copywriting, Video Editing' },
  { name: 'SEO & SEM', icon: Search, techs: 'Google Ads, Ahrefs, SEMrush, Keyword Research' },
  { name: 'Social Media', icon: Share2, techs: 'Meta Ads, LinkedIn, Instagram, Social Media Strategy' },
  { name: 'Strategy', icon: Target, techs: 'Market Research, Brand Growth, Campaign Planning, Budgeting' },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: "spring", stiffness: 100 }
  }
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-100 text-center">
            <span className="text-red-500 font-mono text-xl mr-2 flex items-center justify-center mb-2">02.</span>
            Technical Expertise
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group relative p-6 bg-slate-900 rounded-2xl border border-slate-800 hover:border-red-500/50 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(239,68,68,0.15)] overflow-hidden"
              >
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-red-500/0 to-rose-500/0 group-hover:from-red-500/10 group-hover:to-rose-500/10 transition-colors duration-500" />
                
                <div className="relative z-10 flex items-start gap-4">
                  <div className="p-3 bg-slate-800 rounded-lg group-hover:bg-red-500/20 group-hover:text-red-500 text-slate-300 transition-colors duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-200 mb-2">{skill.name}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{skill.techs}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
