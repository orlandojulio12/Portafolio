import { useRef } from 'react';
import { motion, useScroll } from 'motion/react';
import Section from '../ui/Section';
import Reveal from '../ui/Reveal';
import { steps, modes } from '../data';

const Process = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  return (
    <Section id="proceso" eyebrow="Cómo trabajo" title="De la idea a tu producto">
      <ol ref={ref} className="relative space-y-6 pl-14">
        <li aria-hidden="true" className="absolute bottom-0 left-5 top-0 !mt-0 w-0.5 bg-line">
          <motion.span style={{ scaleY: scrollYProgress }} className="block h-full origin-top bg-gradient-to-b from-brand to-teal" />
        </li>
        {steps.map(([title, text], i) => (
          <li key={title} className="relative">
            <span className="absolute -left-14 top-3 flex h-10 w-10 items-center justify-center rounded-full border border-brand bg-bg font-display font-bold">{i + 1}</span>
            <Reveal className="card p-5">
              <h3 className="font-display text-lg font-bold">{title}</h3>
              <p className="mt-1 text-muted">{text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
      <h3 className="mt-14 font-display text-2xl font-bold">Formas de contratación</h3>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {modes.map(([title, text], i) => (
          <Reveal key={title} delay={i * 0.08} className="card p-5">
            <h4 className="font-semibold text-teal">{title}</h4>
            <p className="mt-2 text-sm text-muted">{text}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
};

export default Process;
