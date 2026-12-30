import { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import MagneticCursor from './components/MagneticCursor';
import SplitMenu from './components/SplitMenu';
import KeyboardHUD from './components/KeyboardHUD';
import ScrollProgress from './components/ScrollProgress';
import ScrollRail from './components/ScrollRail';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutStatement from './components/AboutStatement';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();

  // Scroll-reactive Aurora glow shift (Nivora inspired)
  const orbOneY = useTransform(scrollYProgress, [0, 1], ['0%', '45%']);
  const orbOneScale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.25, 0.95]);
  const orbTwoY = useTransform(scrollYProgress, [0, 1], ['0%', '-40%']);
  const orbTwoScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1.2, 1.3]);
  const orbHue = useTransform(scrollYProgress, [0, 1], ['hue-rotate(0deg)', 'hue-rotate(28deg)']);

  return (
    <div className="relative min-h-screen bg-void text-chalk overflow-x-clip">
      <MagneticCursor />

      {/* Silky Scroll-Reactive Aurora Ambient Washes (zero hard edges) */}
      <motion.div
        style={{
          y: orbOneY,
          scale: orbOneScale,
          filter: orbHue,
          background:
            'radial-gradient(circle, rgba(139, 92, 246, 0.26) 0%, rgba(139, 92, 246, 0.08) 42%, transparent 72%)',
        }}
        className="pointer-events-none fixed -top-48 -right-40 h-[760px] w-[760px] rounded-full z-0"
        aria-hidden="true"
      />
      <motion.div
        style={{
          y: orbTwoY,
          scale: orbTwoScale,
          filter: orbHue,
          background:
            'radial-gradient(circle, rgba(34, 211, 238, 0.2) 0%, rgba(34, 211, 238, 0.06) 44%, transparent 74%)',
        }}
        className="pointer-events-none fixed -bottom-52 -left-44 h-[740px] w-[740px] rounded-full z-0"
        aria-hidden="true"
      />

      {/* Subtle film grain */}
      <div
        className="editorial-grain fixed inset-0 pointer-events-none z-0"
        aria-hidden="true"
      />

      <SplitMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <KeyboardHUD
        onToggleMenu={() => setMenuOpen((m) => !m)}
        onEscape={() => setMenuOpen(false)}
      />
      <ScrollProgress />
      <ScrollRail />
      <Navbar onOpenMenu={() => setMenuOpen(true)} />

      <main className="relative z-10">
        <Hero />
        <AboutStatement />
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
