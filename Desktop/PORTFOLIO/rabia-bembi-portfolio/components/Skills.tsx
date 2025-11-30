import React from 'react';
import { motion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../constants';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-slate-100 dark:bg-slate-900/50">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Technical Arsenal
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
          <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            A comprehensive suite of tools and technologies I use to build scalable solutions.
          </p>
        </motion.div>

        <div className="space-y-16">
          {SKILL_CATEGORIES.map((category, idx) => (
            <div key={category.title} className="relative">
              <motion.h3 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-8 flex items-center justify-center md:justify-start"
              >
                <span className="w-2 h-2 bg-secondary rounded-full mr-3 shadow-[0_0_10px_rgba(6,182,212,0.8)]"></span>
                {category.title}
                <span className="flex-grow h-px bg-slate-200 dark:bg-slate-800 ml-4 hidden md:block"></span>
              </motion.h3>
              
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                {category.skills.map((skill, sIdx) => (
                  <motion.div
                    key={skill}
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: (idx * 0.1) + (sIdx * 0.05), type: "spring", stiffness: 200 }}
                    whileHover={{ scale: 1.1, y: -5 }}
                    className="relative group cursor-default"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-full blur opacity-20 group-hover:opacity-60 transition-opacity duration-300"></div>
                    <div className="relative px-6 py-3 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full border border-slate-200 dark:border-slate-700 shadow-sm group-hover:border-primary/50 dark:group-hover:border-secondary/50 transition-colors">
                       <span className="font-medium text-sm md:text-base">{skill}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;