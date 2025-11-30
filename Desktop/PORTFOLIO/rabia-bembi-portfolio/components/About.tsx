import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, TrendingUp, Smartphone, Rocket } from 'lucide-react';

const cards = [
  {
    title: 'Full Stack Developer',
    icon: <Code2 className="w-8 h-8 text-primary" />,
    desc: 'Building scalable web applications using React, Node, and modern tools.'
  },
  {
    title: 'CRM Architect',
    icon: <Database className="w-8 h-8 text-secondary" />,
    desc: 'Designing complex customer relationship logic and data structures.'
  },
  {
    title: 'Mobile App Dev',
    icon: <Smartphone className="w-8 h-8 text-accent" />,
    desc: 'Creating cross-platform mobile experiences with React Native.'
  },
  {
    title: 'Growth Engineer',
    icon: <TrendingUp className="w-8 h-8 text-green-500" />,
    desc: 'Bridging marketing and engineering to drive user acquisition.'
  }
];

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-slate-50/50 dark:bg-slate-900/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
             <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-6">
               About Me
               <span className="block w-20 h-1.5 bg-gradient-to-r from-primary to-secondary mt-2 rounded-full"></span>
             </h2>
             
             <div className="prose prose-lg dark:prose-invert text-slate-600 dark:text-slate-300">
               <p className="mb-4 leading-relaxed">
                 I am a passionate <strong>Full Stack Developer & Growth Engineer</strong> with a knack for building systems that not only function flawlessly but also drive business results.
               </p>
               <p className="mb-4 leading-relaxed">
                 My journey blends core software engineering with marketing technology logic. From architecting dynamic CRM systems to deploying cross-platform mobile apps, I focus on scalable, high-performance solutions.
               </p>
               <p className="leading-relaxed">
                 My strengths lie in system thinking, debugging complex integrations, and cross-dev bootstrapping—taking ideas from zero to production ready code.
               </p>
             </div>

             <div className="mt-8 flex gap-4">
                <div className="px-4 py-2 bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700">
                  <span className="block text-2xl font-bold text-primary">5+</span>
                  <span className="text-xs text-slate-500 uppercase tracking-wider">Years Exp.</span>
                </div>
                <div className="px-4 py-2 bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700">
                  <span className="block text-2xl font-bold text-secondary">20+</span>
                  <span className="text-xs text-slate-500 uppercase tracking-wider">Projects</span>
                </div>
             </div>
          </motion.div>

          {/* Cards Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
            {cards.map((card, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5, boxShadow: "0 10px 30px -10px rgba(99, 102, 241, 0.2)" }}
                className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700 group"
              >
                <div className="mb-4 p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg inline-block group-hover:bg-indigo-50 dark:group-hover:bg-indigo-900/30 transition-colors">
                  {card.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2">{card.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  {card.desc}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;