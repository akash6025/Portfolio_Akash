import { useState, useEffect } from 'react';
import AmbientBackdrop from './components/AmbientBackdrop';
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import Hero from './components/Hero';
import ScrollRibbon from './components/ScrollRibbon';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';

const ribbonItems = [
  'RAG & LANGGRAPH',
  'SPRING BOOT 3',
  '12.86M ROWS ANALYZED',
  'REACT + SOCKET.IO',
  'DISTILBERT & LIGHTGBM',
  'DOCKER & MLFLOW',
];

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('darkMode');
      if (saved !== null) return JSON.parse(saved);
    }
    return true;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  return (
    <div className="relative min-h-screen text-fg">
      <AmbientBackdrop />
      <ScrollProgress />
      <Navbar darkMode={darkMode} toggleDarkMode={() => setDarkMode((d) => !d)} />
      <main>
        <Hero />
        <ScrollRibbon items={ribbonItems} baseVelocity={-1.4} />
        <Projects />
        <Skills />
        <Education />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
