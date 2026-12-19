import { useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { FaBars, FaTimes, FaMoon, FaSun } from 'react-icons/fa';
import { profile } from '../data';

const links = [['Proyectos', '#proyectos'], ['Servicios', '#servicios'], ['Proceso', '#proceso'], ['Experiencia', '#experiencia'], ['Contacto', '#contacto']];

const toggleTheme = () => {
  const light = document.documentElement.classList.toggle('light');
  try { localStorage.setItem('theme', light ? 'light' : 'dark'); } catch { /* sin almacenamiento */ }
};

const icon = 'flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-line hover:border-brand';

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  return (
    <header className="sticky top-0 z-30 border-b border-line/60 bg-bg/80 backdrop-blur-lg">
      <motion.div aria-hidden="true" style={{ scaleX }} className="absolute inset-x-0 top-0 h-0.5 origin-left bg-gradient-to-r from-brand to-teal" />
      <nav className="wrap flex items-center justify-between py-3" aria-label="Principal">
        <a href="#inicio" className="font-display text-xl font-bold">Orlando<span className="grad">Julio</span></a>
        <ul className="hidden gap-7 text-sm text-muted md:flex">
          {links.map(([n, h]) => <li key={h}><a href={h} className="hover:text-text">{n}</a></li>)}
        </ul>
        <div className="flex items-center gap-2">
          <button type="button" onClick={toggleTheme} className={icon} aria-label="Cambiar entre tema claro y oscuro">
            <FaSun className="[.light_&]:hidden" aria-hidden="true" />
            <FaMoon className="hidden [.light_&]:block" aria-hidden="true" />
          </button>
          <a href={profile.cv} download className="btn-solid max-sm:hidden">Descargar CV</a>
          <button type="button" onClick={() => setOpen(!open)} className={`${icon} md:hidden`} aria-expanded={open} aria-label="Menú">
            {open ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden border-t border-line md:hidden">
            {links.map(([n, h]) => <li key={h}><a href={h} onClick={() => setOpen(false)} className="block px-6 py-3">{n}</a></li>)}
            <li><a href={profile.cv} download className="block px-6 py-3 text-brand">Descargar CV</a></li>
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
