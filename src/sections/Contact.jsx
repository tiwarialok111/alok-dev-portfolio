import { motion } from 'framer-motion';
import { FaEnvelope, FaGithub, FaLinkedin, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';
import AnimatedSection from '../components/AnimatedSection';

const ContactInfo = ({ icon: Icon, title, value, link }) => (
  <div className="flex items-start gap-4 mb-6">
    <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-primary flex-shrink-0 group-hover:scale-110 transition-transform">
      <Icon size={20} />
    </div>
    <div>
      <h4 className="text-white font-medium mb-1">{title}</h4>
      {link ? (
        <a href={link} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-primary transition-colors">
          {value}
        </a>
      ) : (
        <p className="text-slate-400">{value}</p>
      )}
    </div>
  </div>
);

const Contact = () => {
  return (
    <AnimatedSection id="contact" className="relative">
      {/* Background decoration */}
      <div className="absolute top-1/2 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10 mix-blend-screen" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="heading">Get In <span className="text-gradient">Touch</span></h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
            Have a question or want to work together? Feel free to reach out to me.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          <motion.div 
            className="lg:col-span-2 space-y-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="glass-card p-8 group h-full">
              <h3 className="text-2xl font-bold text-white mb-8">Contact Information</h3>
              
              <ContactInfo 
                icon={FaEnvelope} 
                title="Email" 
                value="alok.tiwari@example.com" 
                link="mailto:alok.tiwari@example.com" 
              />
              <ContactInfo 
                icon={FaGithub} 
                title="GitHub" 
                value="github.com/alok-tiwari" 
                link="https://github.com/alok-tiwari" 
              />
              <ContactInfo 
                icon={FaLinkedin} 
                title="LinkedIn" 
                value="linkedin.com/in/alok-tiwari" 
                link="https://linkedin.com/in/alok-tiwari" 
              />
              <ContactInfo 
                icon={FaMapMarkerAlt} 
                title="Location" 
                value="Vadodara, Gujarat, India" 
              />
            </div>
          </motion.div>

          <motion.div 
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <form className="glass-card p-8 space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-slate-300">Your Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-slate-300">Your Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium text-slate-300">Subject</label>
                <input 
                  type="text" 
                  id="subject" 
                  className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  placeholder="Project Inquiry"
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-slate-300">Message</label>
                <textarea 
                  id="message" 
                  rows="5" 
                  className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-none"
                  placeholder="Hello, I'd like to talk about..."
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                className="w-full py-3 px-6 bg-gradient-to-r from-primary to-accent hover:from-violet-600 hover:to-cyan-600 text-white font-medium rounded-lg shadow-lg shadow-primary/20 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-1"
              >
                Send Message <FaPaperPlane />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  );
};

export default Contact;
