import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Tabs, TabsList, TabsTrigger, TabsHighlight, TabsHighlightItem } from '@animate-ui/react/primitives/tabs';
import { Tilt, TiltContent } from '@animate-ui/react/primitives/effects/tilt';
import { FaChevronLeft, FaChevronRight, FaExternalLinkAlt, FaFileAlt } from 'react-icons/fa';
import Section from '../ui/Section';
import Modal from '../ui/Modal';
import { projects } from '../data';

const filters = [['todos', 'Todos'], ['web', 'Web'], ['movil', 'Móvil'], ['datos', 'Datos']];

const Cover = ({ project, className }) => project.images[0]
  ? <img src={project.images[0]} alt={`Captura de ${project.name}`} loading="lazy" width="1200" height="750" className={`aspect-[16/10] w-full object-cover object-top ${className}`} />
  : <div className={`flex aspect-[16/10] items-center justify-center bg-bg text-5xl text-brand ${className}`} aria-hidden="true"><FaFileAlt /></div>;

const Gallery = ({ project }) => {
  const [i, setI] = useState(0);
  const { images, name, note } = project;
  if (!images.length) return null;
  const move = (d) => setI((i + d + images.length) % images.length);
  const nav = 'absolute top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white';
  return (
    <figure className="mt-5">
      <div className="relative">
        <AnimatePresence mode="wait">
          <motion.img key={images[i]} src={images[i]} alt={`${name}, imagen ${i + 1} de ${images.length}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="w-full rounded-xl border border-line" />
        </AnimatePresence>
        {images.length > 1 && <>
          <button type="button" onClick={() => move(-1)} className={`${nav} left-2`} aria-label="Imagen anterior"><FaChevronLeft aria-hidden="true" /></button>
          <button type="button" onClick={() => move(1)} className={`${nav} right-2`} aria-label="Imagen siguiente"><FaChevronRight aria-hidden="true" /></button>
        </>}
      </div>
      {note && <figcaption className="mt-2 text-xs text-muted">{note}</figcaption>}
    </figure>
  );
};

const SiteLink = ({ project, className }) => {
  const label = project.url.includes('github') ? 'Ver código' : 'Visitar sitio';
  return (
    <a href={project.url} target="_blank" rel="noreferrer" aria-label={`${label} de ${project.name}`} className={className}>
      {label} <FaExternalLinkAlt aria-hidden="true" />
    </a>
  );
};

const Projects = () => {
  const [filter, setFilter] = useState('todos');
  const [open, setOpen] = useState(false);
  const [all, setAll] = useState(false); // en el móvil se muestran 6 hasta pedir el resto
  const [current, setCurrent] = useState(projects[0]); // se conserva mientras el diálogo se cierra
  const list = projects.filter((x) => filter === 'todos' || x.cat.includes(filter));

  return (
    <Section id="proyectos" eyebrow="Portafolio" title="Proyectos" intro="Toca un proyecto para ver las capturas, lo que hice y con qué lo construí.">
      <Tabs value={filter} onValueChange={setFilter}>
        <TabsHighlight className="inset-0 rounded-full bg-brand">
          <TabsList aria-label="Filtrar proyectos" className="inline-flex max-w-full rounded-full border border-line bg-surface p-1">
            {filters.map(([v, label]) => (
              <TabsHighlightItem key={v} value={v}>
                <TabsTrigger value={v} className="min-h-11 cursor-pointer rounded-full px-4 text-sm font-semibold data-[state=active]:text-bg sm:px-6">{label}</TabsTrigger>
              </TabsHighlightItem>
            ))}
          </TabsList>
        </TabsHighlight>
      </Tabs>

      <motion.ul layout className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
        <AnimatePresence mode="popLayout">
          {list.map((project, i) => (
            <motion.li key={project.id} layout initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.92 }} className={`${filter === 'todos' && project.featured ? 'lg:col-span-3' : 'lg:col-span-2'} ${!all && i >= 6 ? 'max-sm:hidden' : ''}`}>
              <Tilt maxTilt={5} className="h-full">
                <TiltContent className="h-full">
                  <div className="card group flex h-full flex-col overflow-hidden transition-colors hover:border-brand">
                  <button type="button" onClick={() => { setCurrent(project); setOpen(true); }} className="flex w-full flex-1 cursor-pointer flex-col text-left">
                    <span className="block w-full overflow-hidden"><Cover project={project} className="transition-transform duration-500 group-hover:scale-105" /></span>
                    <span className="flex flex-1 flex-col p-5">
                      <span className="text-xs font-semibold uppercase tracking-wide text-teal">{project.kind}</span>
                      <span className="mt-1 font-display text-xl font-bold">{project.name}</span>
                      <span className="mt-2 text-sm text-muted">{project.summary}</span>
                      <span className="mt-4 flex flex-wrap gap-2">{project.tech.slice(0, 3).map((t) => <span key={t} className="chip">{t}</span>)}</span>
                    </span>
                  </button>
                    <div className="px-5 pb-5">
                      {project.url
                        ? <SiteLink project={project} className="btn-line w-full" />
                        : <p className="flex min-h-11 items-center justify-center text-xs text-muted">Sin sitio público</p>}
                    </div>
                  </div>
                </TiltContent>
              </Tilt>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {!all && list.length > 6 && (
        <button type="button" onClick={() => setAll(true)} className="btn-line mt-6 w-full sm:hidden">Ver los {list.length} proyectos</button>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title={current.name} description={current.summary}>
        {current.url && <SiteLink project={current} className="btn-solid mt-4" />}
        <Gallery key={current.id} project={current} />
        <ul className="mt-5 list-disc space-y-2 pl-5">{current.points.map((t) => <li key={t}>{t}</li>)}</ul>
        <div className="mt-5 flex flex-wrap gap-2">{current.tech.map((t) => <span key={t} className="chip">{t}</span>)}</div>
      </Modal>
    </Section>
  );
};

export default Projects;
