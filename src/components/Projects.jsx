import { motion } from 'framer-motion';
import { ExternalLink, CheckCircle2 } from 'lucide-react';
import { FaGithub as Github } from 'react-icons/fa';

const projectsData = [
  {
    title: 'NutriVision App',
    featured: true,
    problem: 'People struggle to track their nutritional intake easily and accurately using modern computer vision.',
    features: [
      'Advanced AI-driven food recognition',
      'Detailed nutritional breakdowns',
      'Intuitive user dashboard',
      'Seamless health tracking'
    ],
    tech: ['TypeScript', 'React', 'Tailwind CSS', 'Node.js'],
    github: 'https://github.com/ritikjagnit/nutrivision-app',
    live: '#',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'AI Mock Interview',
    featured: true,
    problem: 'Job seekers lack accessible platforms for practicing interviews with realistic, AI-driven feedback.',
    features: [
      'Real-time AI interaction',
      'Customized question generation',
      'Performance analytics and feedback',
      'Modern, responsive interface'
    ],
    tech: ['TypeScript', 'Next.js', 'Tailwind CSS', 'OpenAI'],
    github: 'https://github.com/ritikjagnit/Ai_Mock_Interview',
    live: '#',
    image: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=2069&auto=format&fit=crop'
  },
  {
    title: 'JarvisX',
    featured: false,
    problem: 'Users need a personal AI assistant to automate daily tasks and control system functions effortlessly.',
    features: [
      'Voice command recognition',
      'System automation scripts',
      'Customizable task execution'
    ],
    tech: ['Python', 'SpeechRecognition', 'AI Integration'],
    github: 'https://github.com/ritikjagnit/JarvisX',
    live: '#',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'Local Business Management',
    featured: false,
    problem: 'Small local businesses lack digital tools to manage their inventory, staff, and sales efficiently.',
    features: [
      'Comprehensive inventory tracking',
      'Staff management dashboard',
      'Sales reporting and analytics'
    ],
    tech: ['JavaScript', 'Node.js', 'Express', 'HTML/CSS'],
    github: 'https://github.com/ritikjagnit/Local-Business-Management-System',
    live: '#',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop'
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 relative bg-dark">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="space-y-24">
          {projectsData.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className={`flex flex-col ${index % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}
            >
              {/* Project Image */}
              <div className="w-full lg:w-1/2 relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-primary-500 to-accent-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative h-64 sm:h-80 md:h-96 w-full rounded-2xl overflow-hidden border border-gray-800 bg-dark-surface">
                  <div className="absolute inset-0 bg-dark/40 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                  {project.featured && (
                    <div className="absolute top-4 left-4 z-20 bg-primary-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                      Featured
                    </div>
                  )}
                </div>
              </div>

              {/* Project Info */}
              <div className="w-full lg:w-1/2 space-y-6">
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">{project.title}</h3>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="text-xs font-medium text-accent-400 bg-accent-500/10 px-2.5 py-1 rounded-md border border-accent-500/20">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-dark-surface p-6 rounded-xl border border-gray-800 shadow-xl relative z-20">
                  <h4 className="text-white font-medium mb-2 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-500"></span>
                    The Problem
                  </h4>
                  <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                    {project.problem}
                  </p>
                </div>

                <div>
                  <h4 className="text-white font-medium mb-3 text-lg">Key Features</h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {project.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2 text-gray-300 text-sm">
                        <CheckCircle2 className="w-4 h-4 text-primary-500 mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center gap-4 pt-4">
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
                  >
                    <Github className="w-5 h-5" />
                    <span className="font-medium">Code</span>
                  </a>
                  <a 
                    href={project.live} 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-primary-400 transition-colors"
                  >
                    <ExternalLink className="w-5 h-5" />
                    <span className="font-medium">Live Demo</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
