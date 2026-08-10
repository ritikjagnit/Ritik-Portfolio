import { motion, AnimatePresence } from 'framer-motion';
import { X, Award, CheckCircle2, ExternalLink, ShieldCheck, Sparkles, Building2 } from 'lucide-react';

const CertificateModal = ({ cert, onClose }) => {
  if (!cert) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9990] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#03030b]/85 backdrop-blur-xl -z-10"
        />

        {/* Holographic Certificate Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 30 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="relative w-full max-w-2xl bg-[#0a0b16] border-2 border-purple-500/40 rounded-3xl p-6 sm:p-8 shadow-[0_0_80px_rgba(139,92,246,0.3)] overflow-hidden text-white"
        >
          {/* Cyber Top Lines */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400"></div>

          {/* Close Button */}
          <button
            onClick={onClose}
            aria-label="Close Certificate View"
            className="absolute top-6 right-6 p-2 rounded-full bg-[#121426] border border-gray-800 text-gray-400 hover:text-white hover:border-purple-500 transition-colors z-20"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Holographic Header Badge */}
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-2xl bg-purple-600/20 border border-purple-500/40 text-cyan-400 shadow-[0_0_20px_rgba(139,92,246,0.3)]">
              <Award className="w-8 h-8" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-emerald-400" />
                Verified Credential
              </span>
              <h3 className="font-display text-2xl font-bold text-white">
                {cert.title}
              </h3>
            </div>
          </div>

          {/* Issuer & Date Details */}
          <div className="grid grid-cols-2 gap-4 p-4 rounded-2xl bg-[#121426]/70 border border-gray-800 mb-6 text-xs font-mono">
            <div>
              <span className="text-gray-400 block mb-1">Issuing Authority</span>
              <span className="text-purple-300 font-bold text-sm flex items-center gap-1.5">
                <Building2 className="w-4 h-4 text-purple-400" />
                {cert.issuer}
              </span>
            </div>
            <div>
              <span className="text-gray-400 block mb-1">Year / Period</span>
              <span className="text-cyan-300 font-bold text-sm">
                {cert.period}
              </span>
            </div>
          </div>

          {/* Description */}
          <p className="text-gray-300 text-sm leading-relaxed mb-6">
            {cert.description}
          </p>

          {/* Competencies Verified */}
          <div className="mb-6">
            <h4 className="text-xs font-mono uppercase tracking-wider text-purple-400 font-bold mb-3 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Verified Competencies & Skills
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {cert.skills.map((skill, idx) => (
                <div key={idx} className="flex items-center gap-2 p-2.5 rounded-xl bg-[#121426]/40 border border-gray-800 text-xs text-gray-300 font-mono">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Close Action */}
          <div className="pt-4 border-t border-gray-800 flex justify-end">
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-full bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-mono font-semibold text-xs tracking-wider uppercase shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] transition-all"
            >
              Done
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default CertificateModal;
