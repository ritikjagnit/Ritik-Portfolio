import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';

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
      role: 'Junior Full Stack Developer',
      company: 'Tech Solutions Inc.',
      period: '2022 - 2023',
      description: 'Assisted in the development of e-commerce platforms. Implemented responsive UI components and integrated RESTful APIs.',
      current: false
    },
    {
      role: 'Diploma Student',
      company: 'Institute of Technology',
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
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gray-800 transform md:-translate-x-1/2"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 w-8 h-8 rounded-full bg-dark border-4 border-gray-800 transform -translate-x-1/2 flex items-center justify-center z-10">
                  <div className={`w-2.5 h-2.5 rounded-full ${exp.current ? 'bg-primary-500 animate-pulse' : 'bg-gray-600'}`}></div>
                </div>

                {/* Content */}
                <div className="md:w-1/2 pl-10 md:pl-0">
                  <div className={`bg-dark p-6 rounded-2xl border ${exp.current ? 'border-primary-500/50 shadow-[0_0_15px_rgba(139,92,246,0.1)]' : 'border-gray-800'} hover:border-gray-600 transition-colors`}>
                    <div className="flex items-center gap-2 text-sm text-primary-400 mb-2 font-medium">
                      <Calendar className="w-4 h-4" />
                      <span>{exp.period}</span>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-1">{exp.role}</h3>
                    <div className="flex items-center gap-2 text-gray-400 mb-4">
                      <Briefcase className="w-4 h-4" />
                      <span className="font-medium">{exp.company}</span>
                    </div>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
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
