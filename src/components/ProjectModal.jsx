import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, CheckCircle2, Layers, Cpu, Sparkles } from 'lucide-react';
import { FaGithub as Github } from 'react-icons/fa';

const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9990] flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#03030b]/80 backdrop-blur-xl -z-10"
        />

        {/* Modal Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 30 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#0a0b16] border border-purple-500/30 rounded-3xl p-6 sm:p-8 md:p-10 shadow-[0_0_80px_rgba(139,92,246,0.3)] no-scrollbar text-white"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            aria-label="Close Project Details"
            className="absolute top-6 right-6 p-2 rounded-full bg-[#121426] border border-gray-800 text-gray-400 hover:text-white hover:border-purple-500 transition-colors z-20"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Top Banner Image / Canvas Visual */}
          <div className="relative h-64 sm:h-80 w-full rounded-2xl overflow-hidden border border-gray-800 mb-8 bg-[#121426] group">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0b16] via-transparent to-transparent"></div>
            
            {project.featured && (
              <span className="absolute top-4 left-4 z-10 bg-gradient-to-r from-purple-600 to-cyan-500 text-white text-xs font-mono font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg">
                Featured Engineering Project
              </span>
            )}

            <div className="absolute bottom-4 left-6 z-10">
              <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest block mb-1">
                {project.category}
              </span>
              <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                {project.title}
              </h3>
            </div>
          </div>

          {/* Tech Stack Badges */}
          <div className="flex flex-wrap gap-2 mb-8">
            {project.tech.map((tech, idx) => (
              <span
                key={idx}
                className="text-xs font-mono font-semibold text-cyan-300 bg-cyan-500/10 px-3 py-1 rounded-lg border border-cyan-500/30"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Problem & Solution Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="p-6 rounded-2xl bg-[#121426]/70 border border-gray-800">
              <h4 className="text-purple-400 font-mono font-bold text-sm uppercase tracking-wider mb-2 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-400" />
                The Problem
              </h4>
              <p className="text-gray-300 text-sm leading-relaxed">
                {project.problem}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#121426]/70 border border-gray-800">
              <h4 className="text-cyan-400 font-mono font-bold text-sm uppercase tracking-wider mb-2 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-cyan-400" />
                Engineering Solution
              </h4>
              <p className="text-gray-300 text-sm leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Key Features Checklist */}
          <div className="mb-8">
            <h4 className="text-white font-display text-xl font-bold mb-4 flex items-center gap-2">
              <Layers className="w-5 h-5 text-purple-400" />
              Key Features & Architectural Highlights
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-[#121426]/40 border border-gray-800/80 text-sm text-gray-300">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Modal Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-gray-800">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-full bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-mono font-semibold text-xs tracking-wider uppercase flex items-center gap-2 shadow-[0_0_20px_rgba(139,92,246,0.4)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] transition-all"
            >
              <Github className="w-4 h-4" />
              <span>View Source Code</span>
            </a>

            {project.live && project.live !== '#' && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3 rounded-full bg-[#121426] border border-cyan-400 text-cyan-300 hover:text-white font-mono font-semibold text-xs tracking-wider uppercase flex items-center gap-2 hover:bg-cyan-500/10 transition-all"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Demonstration</span>
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ProjectModal;
