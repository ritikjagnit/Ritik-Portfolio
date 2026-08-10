import { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Award, ShieldCheck, Sparkles, ExternalLink, CheckCircle2 } from 'lucide-react';
import CertificateModal from './CertificateModal';
import AnimatedHeading from './AnimatedHeading';

const certificates = [
  {
    id: 1,
    title: 'Full-Stack Software Development',
    issuer: 'MBIG IT Services Private Limited',
    period: '2023 – Present',
    category: 'Full-Stack & Systems',
    description: 'Comprehensive industry software engineering certification covering React.js frontend design, Java & Spring Boot microservices, RESTful API design, and production database optimizations.',
    skills: ['Java & Spring Boot', 'React.js & TypeScript', 'REST API Architecture', 'MySQL Query Optimization']
  },
  {
    id: 2,
    title: 'Computer Engineering Credentials',
    issuer: 'Government Polytechnic, Sakoli',
    period: '2023 – 2027',
    category: 'Academic Credentials',
    description: 'Academic qualification in Computer Engineering covering core computer science principles, data structures, object-oriented design, database management systems, and web technologies.',
    skills: ['Data Structures & Algorithms', 'Object Oriented Programming', 'Database Management (DBMS)', 'Software Lifecycle']
  },
  {
    id: 3,
    title: 'AI & Vision Systems Integration',
    issuer: 'Applied Engineering Projects',
    period: '2024 – 2026',
    category: 'AI & Automation',
    description: 'Practical specialization credential for engineering AI platforms including OpenAI API mock interview systems, computer vision food macro analytics, and Python voice automation.',
    skills: ['OpenAI API Integration', 'Computer Vision Logic', 'SpeechRecognition Models', 'Python Task Automation']
  },
  {
    id: 4,
    title: 'Industry Training & Professional Work',
    issuer: 'MBIG IT Services (mbig.in)',
    period: '1-Year Gap / Work',
    category: 'Industry Experience',
    description: 'Verified 1-year industry training and full-stack software development work at mbig.in building commercial client applications and real-world software modules.',
    skills: ['Commercial App Development', 'Client Codebase Optimization', 'Git Team Collaboration', 'Full-Stack Deployment']
  }
];

const TiltCertCard = ({ children }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 350, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 350, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="tilt-card relative w-full h-full"
    >
      <div style={{ transform: "translateZ(20px)", transformStyle: "preserve-3d" }} className="w-full h-full">
        {children}
      </div>
    </motion.div>
  );
};

const CertificationsSection = () => {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section id="certifications" className="py-28 relative bg-[#03030b] overflow-hidden">
      {/* Radial Lights */}
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[160px] pointer-events-none"></div>
      <div className="absolute bottom-1/3 left-1/4 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[160px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Animated Section Header */}
        <AnimatedHeading
          badgeText="Certifications & Achievements"
          badgeIcon={Award}
          mainText="Holographic"
          highlightText="Credentials"
          description="Verified academic, industry training, and software engineering credentials. Click any card to inspect competencies."
        />

        {/* Certifications Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 perspective-1000">
          {certificates.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              onClick={() => setSelectedCert(cert)}
              className="cursor-pointer h-full"
            >
              <TiltCertCard>
                <div className="glass-card p-8 rounded-3xl border border-gray-800 hover:border-purple-500/50 transition-all duration-500 group flex flex-col justify-between h-full shadow-xl relative overflow-hidden">
                  
                  <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-2xl pointer-events-none"></div>

                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-3.5 rounded-2xl bg-[#0a0b16] border border-gray-800 group-hover:border-purple-500/40 group-hover:shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-all">
                        <Award className="w-6 h-6 text-purple-400" />
                      </div>
                      <span className="text-[11px] font-mono text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20 font-semibold">
                        {cert.period}
                      </span>
                    </div>

                    <span className="text-[10px] font-mono text-purple-400 uppercase tracking-widest block mb-1">
                      {cert.category}
                    </span>
                    <h3 className="font-display text-2xl font-bold text-white group-hover:text-purple-300 transition-colors mb-2">
                      {cert.title}
                    </h3>
                    <p className="text-xs font-mono text-gray-400 mb-4 font-semibold">
                      Issuer: {cert.issuer}
                    </p>
                    <p className="text-gray-300 text-sm leading-relaxed mb-6 line-clamp-3">
                      {cert.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-800/80 text-xs font-mono">
                    <span className="text-cyan-400 group-hover:text-white transition-colors flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                      Inspect Credential →
                    </span>
                    <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-white transition-colors" />
                  </div>

                </div>
              </TiltCertCard>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Modal */}
      <CertificateModal
        cert={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </section>
  );
};

export default CertificationsSection;
