import { MotionConfig, motion } from 'motion/react';
import { FaWhatsapp } from 'react-icons/fa';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Services from './components/Services';
import Process from './components/Process';
import Experience from './components/Experience';
import Faq from './components/Faq';
import Contact from './components/Contact';
import { profile, wa } from './data';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#contenido" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-surface focus:p-3">Saltar al contenido</a>
      <Navbar />
      <main id="contenido">
        <Hero />
        <Projects />
        <Services />
        <Process />
        <Experience />
        <Faq />
        <Contact />
      </main>
      <footer className="border-t border-line pb-24 pt-8">
        <p className="wrap text-sm text-muted">© 2026 {profile.name} · {profile.location}</p>
      </footer>
      <motion.a
        href={wa('Hola Orlando, vi tu portafolio.')} target="_blank" rel="noreferrer" aria-label="Escribir por WhatsApp"
        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.2, type: 'spring' }} whileHover={{ scale: 1.1 }}
        className="fixed bottom-5 right-5 z-20 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-2xl text-[#06210f] shadow-xl"
      >
        <FaWhatsapp aria-hidden="true" />
      </motion.a>
    </MotionConfig>
  );
}

export default App;
