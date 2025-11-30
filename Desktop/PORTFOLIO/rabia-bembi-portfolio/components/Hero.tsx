import React from 'react';
import { motion } from 'framer-motion';
import { Download, Github, Linkedin, Mail, ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 pt-16 md:pt-0">
      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Left Column: Text */}
        <div className="text-center md:text-left order-2 md:order-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-secondary dark:text-cyan-400 font-semibold tracking-wide uppercase text-sm md:text-base mb-4 flex items-center justify-center md:justify-start gap-2">
              <span className="w-8 h-[2px] bg-secondary dark:bg-cyan-400 inline-block"></span>
              Hello World, I am
            </h2>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-6"
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-purple-500 to-secondary animate-pulse-slow">
              Rabia Bembi
            </span>
          </motion.h1>

          <motion.div
             initial={{ opacity: 0, x: -20 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.8, delay: 0.3 }}
             className="mb-8"
          >
             <h3 className="text-2xl md:text-3xl font-bold text-slate-700 dark:text-slate-200 mb-2">
               Full Stack Developer & Growth Engineer
             </h3>
             <p className="text-lg text-slate-500 dark:text-slate-400 font-light leading-relaxed max-w-lg mx-auto md:mx-0">
               React.js • Node.js • React Native • CRM Engineering • PHP • WordPress • AI-Assisted Solutions
             </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap gap-4 justify-center md:justify-start items-center"
          >
            <a
              href="#projects"
              className="group px-8 py-3 rounded-full bg-primary hover:bg-indigo-600 text-white font-medium transition-all shadow-lg hover:shadow-primary/50 flex items-center gap-2"
            >
              View Projects
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#about"
              className="px-8 py-3 rounded-full bg-transparent border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:border-primary dark:hover:border-secondary hover:text-primary dark:hover:text-secondary transition-all flex items-center gap-2"
            >
              About Me
            </a>
            <a
              href="#contact"
              className="px-8 py-3 rounded-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-md hover:shadow-xl transition-all flex items-center gap-2"
            >
              Contact
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-12 flex justify-center md:justify-start gap-6"
          >
              <SocialIcon href="mailto:contact@rabiabembi.dev" icon={<Mail size={24} />} label="Email" />
              <SocialIcon href="https://linkedin.com" icon={<Linkedin size={24} />} label="LinkedIn" />
              <SocialIcon href="https://github.com" icon={<Github size={24} />} label="GitHub" />
          </motion.div>
        </div>

        {/* Right Column: Photo */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="order-1 md:order-2 flex justify-center md:justify-end relative"
        >
          {/* Animated Background Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-primary/20 blur-[80px] rounded-full"></div>
          
          <div className="relative w-64 h-64 md:w-80 md:h-80 animate-float">
             {/* Spinning Border */}
             <div className="absolute inset-0 rounded-full border-2 border-dashed border-secondary/50 animate-[spin_10s_linear_infinite]"></div>
             
             {/* Image Container */}
             <div className="absolute inset-2 rounded-full overflow-hidden border-4 border-slate-100 dark:border-slate-800 shadow-[0_0_30px_rgba(99,102,241,0.3)]">
               <img 
                 src="/images/IMG_9108.jpg" 
                 alt="Rabia Bembi" 
                 className="w-full h-full object-cover"
               />
               <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent mix-blend-overlay"></div>
             </div>

             {/* Floating Nodes Decorations */}
             <motion.div 
               animate={{ y: [0, -10, 0] }}
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
               className="absolute -top-4 -right-4 w-12 h-12 bg-white dark:bg-slate-800 rounded-lg shadow-xl flex items-center justify-center border border-slate-200 dark:border-slate-700"
             >
                <span className="text-2xl">🚀</span>
             </motion.div>
             <motion.div 
               animate={{ y: [0, 15, 0] }}
               transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
               className="absolute -bottom-2 -left-2 w-10 h-10 bg-white dark:bg-slate-800 rounded-full shadow-xl flex items-center justify-center border border-slate-200 dark:border-slate-700"
             >
                <span className="text-xl">💻</span>
             </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const SocialIcon = ({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="text-slate-400 hover:text-primary dark:hover:text-secondary transition-colors transform hover:scale-110"
    aria-label={label}
  >
    {icon}
  </a>
);

export default Hero;