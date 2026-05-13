import { motion } from 'framer-motion';
import { FaGraduationCap, FaCalendarAlt } from 'react-icons/fa';
import AnimatedSection from '../components/AnimatedSection';
import { educationData } from '../data';

const Education = () => {
  return (
    <AnimatedSection id="education" className="bg-slate-900/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="heading">My <span className="text-gradient">Education</span></h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
        </div>

        <div className="relative border-l-2 border-slate-700 ml-3 md:ml-0 md:pl-0">
          {educationData.map((edu, index) => (
            <motion.div 
              key={edu.id}
              className="mb-10 ml-8 md:ml-12 relative"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <div className="absolute -left-12 md:-left-16 mt-1.5 w-8 h-8 rounded-full bg-slate-800 border-2 border-primary flex items-center justify-center shadow-[0_0_15px_rgba(139,92,246,0.5)]">
                <FaGraduationCap className="text-primary text-sm" />
              </div>
              
              <div className="glass-card p-6 relative before:absolute before:top-4 before:-left-3 before:w-3 before:h-3 before:bg-slate-800 before:border-t before:border-l before:border-slate-700/50 before:rotate-[-45deg] before:z-[-1]">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                  <h3 className="text-xl md:text-2xl font-bold text-white">
                    {edu.degree}
                  </h3>
                  <span className="inline-flex items-center gap-2 text-primary bg-primary/10 px-3 py-1 rounded-full text-sm font-medium whitespace-nowrap w-fit">
                    <FaCalendarAlt /> {edu.duration}
                  </span>
                </div>
                
                <h4 className="text-lg text-accent font-medium mb-3">{edu.institution}</h4>
                <p className="text-slate-400">
                  {edu.description}
                </p>
              </div>
            </motion.div>
          ))}
          
          {/* Timeline end dot */}
          <div className="absolute left-[-5px] bottom-0 w-3 h-3 rounded-full bg-slate-700" />
        </div>
      </div>
    </AnimatedSection>
  );
};

export default Education;
