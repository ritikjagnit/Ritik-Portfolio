import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';

const TiltExperienceCard = ({ children, isCurrent }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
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
      className={`relative w-full bg-dark/40 backdrop-blur-md p-8 rounded-2xl border ${isCurrent ? 'border-primary-500/50 shadow-[0_0_20px_rgba(139,92,246,0.15)]' : 'border-gray-800'} hover:border-accent-500/50 transition-all duration-300 group`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl pointer-events-none"></div>
      <div style={{ transform: "translateZ(30px)", transformStyle: "preserve-3d" }}>
        {children}
      </div>
    </motion.div>
  );
};

const Experience = () => {
  const experiences = [
    {
      role: 'Software Developer',
      company: 'MBIG IT Services',
      period: 'Present',
      description: 'Developing full-stack applications using React.js and Spring Boot. Architecting scalable solutions and collaborating with cross-functional teams to deliver high-quality software products.',
      current: true
    },
    {
      role: 'Diploma Student',
      College: 'Government polytechnic ,Sakoli',
      period: '2019 - 2022',
      description: 'Studied core computer science concepts. Developed strong foundational skills in programming, databases, and software engineering principles.',
      current: false
    }
  ];

  return (
    <section id="experience" className="py-24 relative bg-dark-surface">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            My <span className="text-gradient">Journey</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="relative">
          {/* Glowing Timeline Line */}
          <div className="absolute left-[19px] md:left-1/2 top-4 bottom-0 w-1 bg-gradient-to-b from-primary-500/40 via-accent-500/20 to-transparent transform md:-translate-x-1/2 rounded-full blur-[1px]"></div>
          <div className="absolute left-[20px] md:left-1/2 top-4 bottom-0 w-px bg-gradient-to-b from-primary-500 via-accent-500 to-transparent transform md:-translate-x-1/2"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''
                  }`}
              >
                {/* 3D Timeline Dot */}
                <div className="absolute left-[20px] md:left-1/2 w-10 h-10 rounded-full bg-dark-surface border border-gray-700 transform -translate-x-1/2 flex items-center justify-center z-10 shadow-[0_0_15px_rgba(0,0,0,0.5)]">
                  <div className={`w-3 h-3 rounded-full ${exp.current ? 'bg-primary-500 shadow-[0_0_10px_rgba(139,92,246,0.8)] animate-pulse' : 'bg-gray-500'}`}></div>
                </div>

                {/* Content */}
                <div className="md:w-1/2 pl-14 md:pl-0 perspective-1000">
                  <TiltExperienceCard isCurrent={exp.current}>
                    <div className="flex items-center gap-2 text-sm text-primary-400 mb-3 font-semibold tracking-wider uppercase">
                      <Calendar className="w-4 h-4" />
                      <span>{exp.period}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-all">{exp.role}</h3>
                    <div className="flex items-center gap-2 text-gray-300 mb-5 font-medium">
                      <Briefcase className="w-4 h-4 text-accent-500" />
                      <span>{exp.company || exp.College}</span>
                    </div>
                    <p className="text-gray-400 text-base leading-relaxed group-hover:text-gray-300 transition-colors">
                      {exp.description}
                    </p>
                  </TiltExperienceCard>
                </div>

                {/* Empty Space for alignment */}
                <div className="hidden md:block md:w-1/2"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
