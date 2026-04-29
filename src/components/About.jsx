import { motion } from 'framer-motion';
import { User, GraduationCap, Code2, Briefcase } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: <GraduationCap className="w-6 h-6 text-primary-500" />,
      title: 'Education',
      description: 'Started as a curious diploma student fascinated by how the web works.',
    },
    {
      icon: <Code2 className="w-6 h-6 text-secondary-500" />,
      title: 'Evolution',
      description: 'Mastered React, Java, and Spring Boot to build full-stack solutions.',
    },
    {
      icon: <Briefcase className="w-6 h-6 text-accent-500" />,
      title: 'Profession',
      description: 'Now a working Software Developer delivering real-world impact.',
    },
  ];

  return (
    <section id="about" className="py-24 relative bg-dark overflow-hidden">
      {/* Ambient Background Blobs */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-accent-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6 text-gray-300 leading-relaxed text-lg"
          >
            <p>
              My journey didn't start with a traditional computer science degree. It began with an intense curiosity during my diploma studies, where I discovered the power of writing code that people can interact with. 
            </p>
            <p>
              What started as tinkering with simple 
              <span className="px-2 py-0.5 rounded bg-gray-800 text-gray-200 text-sm font-medium mx-1 border border-gray-700">HTML</span> 
              and 
              <span className="px-2 py-0.5 rounded bg-gray-800 text-gray-200 text-sm font-medium mx-1 border border-gray-700">CSS</span> 
              evolved into a deep dive into complex architectures. I transitioned from a passionate student to a professional <span className="text-white font-medium">Software Developer</span> by relentlessly building, failing, and learning.
            </p>
            <p>
              Today, I specialize in the 
              <span className="px-2 py-0.5 rounded bg-primary-500/20 text-primary-400 text-sm font-medium mx-1 border border-primary-500/30">React</span> 
              ecosystem on the frontend and robust 
              <span className="px-2 py-0.5 rounded bg-accent-500/20 text-accent-400 text-sm font-medium mx-1 border border-accent-500/30">Java / Spring Boot</span> 
              architectures on the backend. I don't just write code; I engineer digital experiences that bridge the gap between complex technical requirements and intuitive user interfaces.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid gap-6"
          >
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.02, x: 5 }}
                className="relative flex items-start gap-4 p-6 rounded-2xl bg-dark-surface/50 backdrop-blur-sm border border-gray-800 hover:border-primary-500/50 transition-colors shadow-lg group overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="p-3 rounded-lg bg-dark border border-gray-800 group-hover:border-primary-500/50 group-hover:shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-all z-10">
                  {feature.icon}
                </div>
                <div className="z-10">
                  <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-primary-400 transition-colors">{feature.title}</h3>
                  <p className="text-gray-400 group-hover:text-gray-300 transition-colors">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Github Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-20 border-t border-gray-800 pt-16"
        >
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">GitHub <span className="text-gradient">Activity</span></h3>
            <p className="text-gray-400">My open source contributions and coding habits</p>
          </div>
          
          <div className="flex flex-col lg:flex-row gap-6 justify-center items-center">
            <div className="w-full lg:w-auto bg-dark-surface p-4 rounded-2xl border border-gray-800 shadow-lg hover:border-gray-700 hover:shadow-primary-500/10 transition-all">
              <img 
                src="https://github-readme-stats-eight-theta.vercel.app/api?username=ritikjagnit&show_icons=true&theme=radium&hide_border=true&bg_color=1e293b&title_color=8b5cf6&icon_color=0ea5e9&text_color=cbd5e1" 
                alt="Ritik's GitHub stats" 
                className="w-full h-auto"
              />
            </div>
            <div className="w-full lg:w-auto bg-dark-surface p-4 rounded-2xl border border-gray-800 shadow-lg hover:border-gray-700 hover:shadow-accent-500/10 transition-all">
              <img 
                src="https://github-readme-stats-eight-theta.vercel.app/api/top-langs/?username=ritikjagnit&layout=compact&theme=radium&hide_border=true&bg_color=1e293b&title_color=8b5cf6&text_color=cbd5e1" 
                alt="Ritik's Top Languages" 
                className="w-full h-auto"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
