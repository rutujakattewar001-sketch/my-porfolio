import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Folder } from 'lucide-react';

const projects = [
  {
    title: 'SEO Optimization & Content Strategy',
    description: 'Developed a comprehensive SEO and content marketing strategy that increased organic traffic by 45% over 6 months. Conducted keyword research and competitor analysis to guide content creation.',
    techs: ['Google Analytics', 'Ahrefs', 'SEMrush', 'WordPress'],
    external: 'https://www.cafecoffeeday.com/',
  },
  {
    title: 'Social Media Brand Campaign',
    description: 'Spearheaded a multi-platform social media campaign across Instagram and LinkedIn. Resulted in a 30% increase in brand engagement and a 15% increase in lead generation through targeted Meta Ads.',
    techs: ['Meta Ads', 'LinkedIn Ads', 'Canva', 'Hootsuite'],
    external: '#',
  },
  {
    title: 'B2B Email Marketing Funnel',
    description: 'Designed and implemented an automated B2B email marketing funnel. Segmented audiences based on engagement and drove a 22% open rate with a 5% conversion rate on product demos.',
    techs: ['HubSpot', 'Mailchimp', 'Copywriting', 'A/B Testing'],
    external: '#',
  },
  {
    title: 'Data-Driven Market Research',
    description: 'Conducted extensive market research to identify new customer segments for a SaaS product launch. Analyzed consumer data to refine the go-to-market strategy and budget allocation.',
    techs: ['Data Analysis', 'SurveyMonkey', 'Excel', 'Tableau'],
    external: '#',
  }
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: "spring", stiffness: 100 }
  }
};

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-100">
            <span className="text-red-500 font-mono text-xl mr-2">03.</span>
            Some Things I've Built
          </h2>
          <div className="h-px bg-slate-800 flex-1 ml-4 max-w-xs" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="group relative bg-slate-900 rounded-xl p-8 flex flex-col justify-between hover:-translate-y-2 transition-transform duration-300 shadow-xl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-red-500/0 to-rose-500/0 group-hover:from-red-500/5 group-hover:to-rose-500/5 transition-colors duration-500 rounded-xl border border-slate-800 group-hover:border-red-500/50" />
              
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <Folder className="w-10 h-10 text-red-500" />
                  <div className="flex items-center gap-4">
                    <a href={project.external} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-red-500 transition-colors">
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-slate-200 group-hover:text-red-500 transition-colors mb-4">
                  <a href={project.external} target="_blank" rel="noopener noreferrer" className="focus:outline-none">
                    <span className="absolute inset-0" aria-hidden="true" />
                    {project.title}
                  </a>
                </h3>
                
                <p className="text-slate-400 text-sm leading-relaxed mb-8">
                  {project.description}
                </p>
              </div>
              
              <div className="relative z-10 mt-auto">
                <ul className="flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs text-slate-500">
                  {project.techs.map((tech, i) => (
                    <li key={i}>{tech}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        {/* Optional "View More" CTA could go here */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
           <button className="px-8 py-3 bg-transparent border border-red-500 text-red-500 hover:bg-red-500/10 rounded-full font-medium transition-colors">
              Show More
           </button>
        </motion.div>
      </div>
    </section>
  );
}
