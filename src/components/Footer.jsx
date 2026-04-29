const Footer = () => {
  return (
    <footer className="bg-dark pt-12 pb-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-8 pb-8 border-b border-gray-800/50">
          <div className="flex flex-col items-center md:items-start gap-4">
            <a href="#" className="text-2xl font-bold tracking-tighter text-white">
              Ritik<span className="text-primary-500">.</span>
            </a>
            <p className="text-gray-400 text-sm max-w-sm text-center md:text-left">
              Building digital experiences with modern web technologies.
            </p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Ritik Jagnit. All rights reserved.
          </p>
          
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
