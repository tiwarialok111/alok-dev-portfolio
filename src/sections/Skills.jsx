import { motion } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';
import { skillsData } from '../data';

const SkillCategory = ({ title, skills, index }) => {
  return (
    <motion.div 
      className="glass-card p-6"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <h3 className="text-xl font-bold text-white mb-6 border-b border-slate-700 pb-3 inline-block">
        {title}
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
        {skills.map((skill, i) => (
          <motion.div 
            key={i} 
            className="flex flex-col items-center justify-center p-3 rounded-xl hover:bg-slate-700/30 transition-colors group"
            whileHover={{ y: -5 }}
          >
            <skill.icon className={`text-4xl mb-3 ${skill.color} group-hover:scale-110 transition-transform`} />
            <span className="text-sm text-slate-300 font-medium text-center">{skill.name}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

const Skills = () => {
  return (
    <AnimatedSection id="skills" className="bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="heading">My <span className="text-gradient">Skills</span></h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
            Technologies and tools I work with to build modern applications.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <SkillCategory title="Frontend Development" skills={skillsData.frontend} index={0} />
          <SkillCategory title="Backend & Database" skills={[...skillsData.backend, ...skillsData.database]} index={1} />
          <SkillCategory title="Tools & Version Control" skills={skillsData.tools} index={2} />
          
          <motion.div 
            className="glass-card p-6 flex flex-col justify-center items-center text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="text-2xl font-bold text-white mb-4">Always Learning</h3>
            <p className="text-slate-400 mb-6">
              Currently focusing on enhancing my skills in <span className="text-primary font-medium">Next.js</span> and <span className="text-accent font-medium">System Design</span> to build even more robust applications.
            </p>
            <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-primary to-accent"
                initial={{ width: 0 }}
                whileInView={{ width: '85%' }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.5 }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  );
};

export default Skills;
