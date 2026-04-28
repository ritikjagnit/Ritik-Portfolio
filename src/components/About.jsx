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
    <section id="about" className="py-24 relative bg-dark">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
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
              What started as tinkering with simple HTML and CSS evolved into a deep dive into complex architectures. I transitioned from a passionate student to a professional <span className="text-white font-medium">Software Developer</span> by relentlessly building, failing, and learning.
            </p>
            <p>
              Today, I specialize in the React ecosystem on the frontend and robust Java/Spring Boot architectures on the backend. I don't just write code; I engineer digital experiences that bridge the gap between complex technical requirements and intuitive user interfaces.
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
                className="flex items-start gap-4 p-6 rounded-2xl bg-surface border border-gray-800 hover:border-gray-700 transition-colors shadow-lg"
              >
                <div className="p-3 rounded-lg bg-dark border border-gray-800">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-gray-400">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
