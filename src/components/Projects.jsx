import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Folder, X, ImageIcon } from 'lucide-react';

const projects = [
  {
    title: 'SEO Optimization & Content Strategy',
    description: 'Developed a comprehensive SEO and content marketing strategy that increased organic traffic by 45% over 6 months. Conducted keyword research and competitor analysis to guide content creation.',
    techs: ['Google Analytics', 'Ahrefs', 'SEMrush', 'WordPress'],
    images: ['/projects/analytics.png', '/projects/analytics2.png'],
  },
  {
    title: 'Social Media Brand Campaign',
    description: 'Spearheaded a multi-platform social media campaign across Instagram and LinkedIn. Resulted in a 30% increase in brand engagement and a 15% increase in lead generation through targeted Meta Ads.',
    techs: ['Meta Ads', 'LinkedIn Ads', 'Canva', 'Hootsuite'],
    external: '#',
    videos: ['/projects/social_media_campaign.mp4'],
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
  const [selectedProject, setSelectedProject] = useState(null);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedProject]);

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
              onClick={() => (project.images || project.videos) && setSelectedProject(project)}
              className={`group relative bg-slate-900 rounded-xl p-8 flex flex-col justify-between hover:-translate-y-2 transition-transform duration-300 shadow-xl ${(project.images || project.videos) ? 'cursor-pointer' : ''}`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-red-500/0 to-rose-500/0 group-hover:from-red-500/5 group-hover:to-rose-500/5 transition-colors duration-500 rounded-xl border border-slate-800 group-hover:border-red-500/50" />
              
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <Folder className="w-10 h-10 text-red-500" />
                  <div className="flex items-center gap-4">
                      { (project.images || project.videos) && (
                        <button
                          type="button"
                          className="text-slate-400 group-hover:text-red-500 transition-colors flex items-center gap-2 text-sm bg-slate-800/50 px-3 py-1 rounded-full hover:bg-slate-700/30"
                        >
                          <ImageIcon className="w-4 h-4" /> View Media
                        </button>
                      ) }
                    {project.external && project.external !== '#' && (
                      <a href={project.external} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-red-500 transition-colors" onClick={(e) => e.stopPropagation()}>
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-slate-200 group-hover:text-red-500 transition-colors mb-4">
                  {project.external && project.external !== '#' ? (
                    <a href={project.external} target="_blank" rel="noopener noreferrer" className="focus:outline-none" onClick={(e) => e.stopPropagation()}>
                      <span className="absolute inset-0" aria-hidden="true" />
                      {project.title}
                    </a>
                  ) : (
                    <div className="focus:outline-none">
                      <span className="absolute inset-0" aria-hidden="true" />
                      {project.title}
                    </div>
                  )}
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

      {/* Image Gallery Modal */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[999] flex items-center justify-center p-4 sm:p-6 bg-slate-950/90 backdrop-blur-sm"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                transition={{ type: "spring", duration: 0.5 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-5xl max-h-[90vh] bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col shadow-2xl"
              >
                <div className="flex items-center justify-between p-4 border-b border-slate-800 bg-slate-900/50 backdrop-blur-md">
                  <h3 className="text-lg font-bold text-slate-200">
                    {selectedProject.title} - Media
                  </h3>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-500/10 rounded-full transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
                
                <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-slate-900">
                  {selectedProject.images?.map((img, idx) => (
                    <div key={idx} className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950 shadow-lg">
                      <img
                        src={img}
                        alt={`${selectedProject.title} screenshot ${idx + 1}`}
                        className="w-full h-auto object-contain"
                        loading="lazy"
                      />
                    </div>
                  ))}
                  {selectedProject.videos?.map((vid, idx) => (
                    <div key={idx} className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950 shadow-lg mt-4">
                      <video
                        src={vid}
                        controls
                        className="w-full h-auto"
                      />
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </section>
  );
}
