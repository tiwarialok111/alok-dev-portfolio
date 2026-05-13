import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12 text-center md:text-left">
          
          <div className="space-y-4">
            <h3 className="text-2xl font-heading font-bold text-white">Alok Kumar Tiwari</h3>
            <p className="text-slate-400 max-w-xs mx-auto md:mx-0">
              A passionate MERN Stack Developer building responsive and modern web applications.
            </p>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="text-slate-400 hover:text-primary transition-colors">Home</a></li>
              <li><a href="#about" className="text-slate-400 hover:text-primary transition-colors">About</a></li>
              <li><a href="#projects" className="text-slate-400 hover:text-primary transition-colors">Projects</a></li>
              <li><a href="#contact" className="text-slate-400 hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-white mb-4">Connect</h4>
            <div className="flex items-center justify-center md:justify-start gap-4">
              <a href="https://github.com/alok-tiwari" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 hover:bg-primary hover:text-white transition-all">
                <FaGithub />
              </a>
              <a href="https://linkedin.com/in/alok-tiwari" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 hover:bg-primary hover:text-white transition-all">
                <FaLinkedin />
              </a>
              <a href="mailto:alok.tiwari@example.com" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 hover:bg-primary hover:text-white transition-all">
                <FaEnvelope />
              </a>
            </div>
          </div>
          
        </div>
        
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-slate-500 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Alok Kumar Tiwari. All rights reserved.
          </p>
          <p className="text-slate-500 text-sm flex items-center gap-1">
            Built with React & Tailwind CSS <FaHeart className="text-secondary" />
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
