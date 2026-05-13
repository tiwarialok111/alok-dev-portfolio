import { motion } from 'framer-motion';
import { FaCode, FaLaptopCode, FaLightbulb } from 'react-icons/fa';
import AnimatedSection from '../components/AnimatedSection';

const About = () => {
  return (
    <AnimatedSection id="about" className="relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="heading">About <span className="text-gradient">Me</span></h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            className="space-y-6 text-slate-300 text-lg leading-relaxed"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p>
              Hello! I'm <span className="text-white font-medium">Alok Kumar Tiwari</span>, a passionate 3rd-year B.Tech Computer Science Engineering student at <span className="text-primary font-medium">Parul University</span>.
            </p>
            <p>
              My journey in web development started with a curiosity about how things work on the internet. Today, I'm a dedicated <span className="text-accent font-medium">MERN Stack Developer</span> who loves building scalable and responsive web applications.
            </p>
            <p>
              I am a problem-solving enthusiast, constantly learning new technologies and best practices to improve my craft. When I'm not coding, you can find me exploring new tech trends or working on open-source projects.
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="glass-card p-6 flex flex-col items-center text-center group">
              <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <FaCode className="text-primary text-2xl" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">10+</h3>
              <p className="text-slate-400">Projects Completed</p>
            </div>

            <div className="glass-card p-6 flex flex-col items-center text-center group">
              <div className="w-14 h-14 rounded-full bg-secondary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <FaLaptopCode className="text-secondary text-2xl" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">15+</h3>
              <p className="text-slate-400">Technologies Learned</p>
            </div>

            <div className="glass-card p-6 flex flex-col items-center text-center group sm:col-span-2">
              <div className="w-14 h-14 rounded-full bg-accent/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <FaLightbulb className="text-accent text-2xl" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">200+</h3>
              <p className="text-slate-400">Problems Solved</p>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  );
};

export default About;
