import { useState } from 'react';
import { motion } from 'motion/react';
import { Tabs, TabsList, TabsTrigger, TabsHighlight, TabsHighlightItem, TabsContents, TabsContent } from '@animate-ui/react/primitives/tabs';
import { FaMobileAlt, FaStore, FaGlobe, FaPuzzlePiece, FaDesktop, FaCogs, FaRobot, FaDatabase, FaChartLine, FaTools, FaCloud, FaWhatsapp, FaPencilRuler, FaCreditCard, FaPlug, FaSyncAlt, FaComments, FaCheck } from 'react-icons/fa';
import Section from '../ui/Section';
import Modal from '../ui/Modal';
import { mainServices, extraServices, wa } from '../data';

const icons = { mobile: FaMobileAlt, store: FaStore, web: FaGlobe, custom: FaPuzzlePiece, desktop: FaDesktop, auto: FaCogs, ai: FaRobot, db: FaDatabase, chart: FaChartLine, support: FaTools, cloud: FaCloud, chat: FaWhatsapp, design: FaPencilRuler, pay: FaCreditCard, api: FaPlug, modern: FaSyncAlt, consult: FaComments };
const groups = [['principales', 'Principales', mainServices], ['complementarios', 'Complementarios', extraServices]];

const Services = () => {
  const [open, setOpen] = useState(false);
  const [item, setItem] = useState(mainServices[0]);

  return (
    <Section id="servicios" eyebrow="Lo que hago" title="Servicios" intro="Soluciones a la medida, de la idea a la publicación y el soporte. Toca un servicio para ver qué incluye.">
      <Tabs defaultValue="principales">
        <TabsHighlight className="inset-0 rounded-full bg-brand">
          <TabsList aria-label="Tipo de servicio" className="inline-flex rounded-full border border-line bg-surface p-1">
            {groups.map(([v, label]) => (
              <TabsHighlightItem key={v} value={v}>
                <TabsTrigger value={v} className="min-h-11 cursor-pointer rounded-full px-5 text-sm font-semibold data-[state=active]:text-bg">{label}</TabsTrigger>
              </TabsHighlightItem>
            ))}
          </TabsList>
        </TabsHighlight>
        <TabsContents className="mt-8">
          {groups.map(([v, , list]) => (
            <TabsContent key={v} value={v}>
              <ul className="grid gap-4 p-1 pt-2 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((service, i) => {
                  const Icon = icons[service.icon];
                  return (
                    <motion.li key={service.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 3) * 0.08 }} whileHover={{ y: -6 }}>
                      <button type="button" onClick={() => { setItem(service); setOpen(true); }} className="card group h-full w-full cursor-pointer p-6 text-left transition-colors hover:border-teal">
                        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/15 text-xl text-brand transition-transform group-hover:rotate-6 group-hover:scale-110"><Icon aria-hidden="true" /></span>
                        <span className="mt-4 block font-display text-lg font-bold">{service.title}</span>
                        <span className="mt-2 block text-sm text-muted">{service.short}</span>
                      </button>
                    </motion.li>
                  );
                })}
              </ul>
            </TabsContent>
          ))}
        </TabsContents>
      </Tabs>

      <Modal open={open} onClose={() => setOpen(false)} title={item.title} description={item.short}>
        <ul className="mt-5 space-y-3">
          {item.includes.map((t) => <li key={t} className="flex gap-3"><FaCheck className="mt-1 shrink-0 text-teal" aria-hidden="true" />{t}</li>)}
        </ul>
        {item.tech.length > 0 && <div className="mt-5 flex flex-wrap gap-2">{item.tech.map((t) => <span key={t} className="chip">{t}</span>)}</div>}
        <a href={wa(`Hola Orlando, me interesa el servicio de ${item.title}.`)} target="_blank" rel="noreferrer" className="btn-solid mt-6"><FaWhatsapp aria-hidden="true" /> Cotizar este servicio</a>
      </Modal>
    </Section>
  );
};

export default Services;
