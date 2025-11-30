import React from 'react';
import { ThemeProvider } from './components/ThemeContext';
import ParticleNetwork from './components/ParticleNetwork';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <div className="min-h-screen relative font-sans selection:bg-primary selection:text-white">
        <ParticleNetwork />
        <Navbar />
        
        <main>
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Contact />
        </main>

        <footer className="py-8 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 text-center">
          <div className="max-w-7xl mx-auto px-4">
            <p className="text-slate-500 dark:text-slate-400 text-sm">
              © {new Date().getFullYear()} Rabia Bembi. All rights reserved.
              
            </p>
          </div>
        </footer>
      </div>
    </ThemeProvider>
  );
};

export default App;
