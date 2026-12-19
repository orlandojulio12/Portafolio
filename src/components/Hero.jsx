import { motion, useScroll, useTransform } from 'motion/react';
import { RotatingTextContainer, RotatingText } from '@animate-ui/react/primitives/texts/rotating';
import { CountingNumber } from '@animate-ui/react/primitives/texts/counting-number';
import { Magnetic } from '@animate-ui/react/primitives/effects/magnetic';
import { FaGithub, FaLinkedin, FaWhatsapp, FaArrowRight } from 'react-icons/fa';
import { profile, projects, mainServices, extraServices, roles, wa } from '../data';

const stats = [
  [projects.length, 'proyectos'],
  [mainServices.length + extraServices.length, 'servicios'],
  [3, 'años creando software'],
];

const shots = [
  ['/projects/crm-dashboard.webp', 'CRM Moollish', 'left-0 top-0 w-[85%]', '0s'],
  ['/projects/invicto.webp', 'Invicto', 'right-0 top-32 w-[70%]', '-2s'],
  ['/projects/tally.webp', 'TallyButton', 'bottom-0 left-4 w-[62%]', '-4s'],
];

const Hero = () => {
  const { scrollY } = useScroll();
  const up = useTransform(scrollY, [0, 600], [0, -60]);
  const down = useTransform(scrollY, [0, 600], [0, 40]);

  return (
    <section id="inicio" className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="aurora -left-20 top-0 h-80 w-80 bg-brand" />
        <div className="aurora right-0 top-40 h-72 w-72 bg-teal" style={{ animationDelay: '-6s' }} />
      </div>
      <div className="wrap relative grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.1fr_1fr]">
        <div>
          {profile.photo && <img src={profile.photo} alt={`Foto de ${profile.name}`} width="112" height="112" className="mb-6 h-28 w-28 rounded-full border-2 border-brand object-cover" />}
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-4 py-2 text-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-teal" aria-hidden="true" />
            Disponible para empleo y proyectos
          </p>
          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] sm:text-7xl">
            {/* letra por letra, sin duplicar el nombre en el HTML que lee Google */}
            {[...'Orlando Julio'].map((c, i) => (
              <motion.span key={i} className="inline-block whitespace-pre" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04, duration: 0.5 }}>{c}</motion.span>
            ))}{' '}
            <span className="grad block">López</span>
          </h1>
          <p className="mt-4 text-xl font-medium">{profile.role}</p>
          <RotatingTextContainer text={roles} duration={2400} className="font-display text-2xl text-teal sm:text-3xl">
            <RotatingText />
          </RotatingTextContainer>
          <p className="mt-4 max-w-xl text-lg text-muted">
            Construyo productos completos, de la base de datos a la app en el teléfono, y me importa que
            sigan siendo fáciles de mantener cuando crecen.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Magnetic strength={0.3}>
              <a href="#proyectos" className="btn-solid">Ver proyectos <FaArrowRight aria-hidden="true" /></a>
            </Magnetic>
            <a href={wa('Hola Orlando, vi tu portafolio y quiero hablar contigo.')} target="_blank" rel="noreferrer" className="btn-line"><FaWhatsapp aria-hidden="true" /> WhatsApp</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-line" aria-label="LinkedIn"><FaLinkedin aria-hidden="true" /></a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn-line" aria-label="GitHub"><FaGithub aria-hidden="true" /></a>
          </div>
        </div>

        <div className="relative mx-auto hidden h-[26rem] w-full max-w-lg lg:block">
          {shots.map(([src, alt, pos, delay], i) => (
            <motion.div key={src} style={{ y: i % 2 ? down : up }} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 + i * 0.2 }} className={`absolute ${pos}`}>
              <img src={src} alt={`Pantalla de ${alt}`} width="1200" height="750" className="float w-full rounded-xl border border-line shadow-2xl" style={{ animationDelay: delay }} />
            </motion.div>
          ))}
        </div>
      </div>

      <dl className="wrap relative grid grid-cols-3 gap-3 pb-10">
        {stats.map(([n, label]) => (
          <div key={label} className="card p-4 text-center sm:p-6">
            <dt className="font-display text-3xl font-bold text-brand sm:text-5xl"><CountingNumber number={n} inView /></dt>
            <dd className="mt-1 text-xs text-muted sm:text-sm">{label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

export default Hero;
