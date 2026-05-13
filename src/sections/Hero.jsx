import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload } from 'react-icons/fa';
import { useState, useEffect } from 'react';

const titles = ["MERN Stack Developer", "Frontend Developer", "Full Stack Web Developer"];

const Hero = () => {
  const [titleIndex, setTitleIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  
  useEffect(() => {
    const currentTitle = titles[titleIndex];
    
    const timeout = setTimeout(() => {
      if (!isDeleting && text === currentTitle) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setTitleIndex((prev) => (prev + 1) % titles.length);
      } else {
        setText(currentTitle.substring(0, text.length + (isDeleting ? -1 : 1)));
      }
    }, isDeleting ? 50 : 100);
    
    return () => clearTimeout(timeout);
  }, [text, isDeleting, titleIndex]);

  return (
    <section id="home" className="min-h-screen flex items-center pt-20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl -z-10 mix-blend-screen" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl -z-10 mix-blend-screen" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col md:flex-row items-center justify-between">
        
        <motion.div 
          className="md:w-3/5 text-center md:text-left z-10"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-accent font-medium mb-2 tracking-wide">Hi, my name is</p>
          <h1 className="font-heading text-5xl md:text-7xl font-bold text-white mb-4">
            Alok Kumar Tiwari
          </h1>
          <div className="h-12 md:h-16 mb-4">
            <h2 className="text-2xl md:text-4xl font-bold text-slate-400">
              I'm a <span className="text-gradient">{text}</span><span className="animate-pulse">|</span>
            </h2>
          </div>
          
          <p className="text-slate-400 text-lg md:text-xl max-w-xl mx-auto md:mx-0 mb-8 leading-relaxed">
            I build responsive and modern full-stack web applications using MERN stack technologies. Passionate about creating seamless user experiences.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 mb-10">
            <a 
              href="#projects" 
              className="px-8 py-3 rounded-full bg-primary hover:bg-violet-600 text-white font-medium transition-colors shadow-lg shadow-primary/30 w-full sm:w-auto text-center"
            >
              View Projects
            </a>
            <a 
              href="#" 
              className="px-8 py-3 rounded-full glass border-slate-600 text-white font-medium hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 w-full sm:w-auto"
            >
              <FaDownload /> Download Resume
            </a>
          </div>
          
          <div className="flex items-center justify-center md:justify-start gap-6 text-slate-400">
            <a href="https://github.com/alok-tiwari" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors transform hover:scale-110">
              <FaGithub size={28} />
            </a>
            <a href="https://linkedin.com/in/alok-tiwari" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors transform hover:scale-110">
              <FaLinkedin size={28} />
            </a>
            <a href="mailto:alok@example.com" className="hover:text-white transition-colors transform hover:scale-110">
              <FaEnvelope size={28} />
            </a>
          </div>
        </motion.div>

        <motion.div 
          className="md:w-2/5 mt-16 md:mt-0 flex justify-center z-10"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary to-secondary rounded-full blur-2xl opacity-40 animate-pulse" />
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-slate-700/50 overflow-hidden relative z-10 bg-slate-800 flex items-center justify-center shadow-2xl">
              {/* Fallback image if user doesn't have one */}
              <div className="text-8xl font-heading font-bold text-slate-600 select-none">AKT</div>
            </div>
            
            {/* Floating badges */}
            <motion.div 
              className="absolute -top-4 -right-4 glass px-4 py-2 rounded-lg text-sm font-medium text-white shadow-xl z-20 flex items-center gap-2"
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-ping" /> Available for work
            </motion.div>
            
            <motion.div 
              className="absolute -bottom-4 -left-4 glass px-4 py-2 rounded-lg text-sm font-medium text-white shadow-xl z-20 flex items-center gap-2"
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            >
              MERN Stack
            </motion.div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
