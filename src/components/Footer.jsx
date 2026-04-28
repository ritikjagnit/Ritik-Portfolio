const Footer = () => {
  return (
    <footer className="bg-dark py-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between">
        <div className="mb-4 md:mb-0">
          <a href="#" className="text-xl font-bold tracking-tighter text-white">
            Ritik<span className="text-primary-500">.</span>
          </a>
        </div>
        
        <p className="text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Ritik Jagnit. All rights reserved.
        </p>
        
        <div className="mt-4 md:mt-0 flex items-center gap-6 text-sm text-gray-500">
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#projects" className="hover:text-white transition-colors">Projects</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
