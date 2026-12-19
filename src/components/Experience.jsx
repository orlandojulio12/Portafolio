import Section from '../ui/Section';
import Reveal from '../ui/Reveal';
import { experience, skills, education } from '../data';

const all = skills.flatMap(([, items]) => items);

const Experience = () => (
  <>
    <Section id="experiencia" eyebrow="Trayectoria" title="Experiencia">
      <div className="grid gap-5 lg:grid-cols-3">
        {experience.map((job, i) => (
          <Reveal key={job.place} delay={i * 0.1} className="card p-6">
            <p className="text-sm font-semibold text-teal">{job.period}</p>
            <h3 className="mt-2 font-display text-xl font-bold">{job.role}</h3>
            <p className="text-brand">{job.place}</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted">{job.points.map((x) => <li key={x}>{x}</li>)}</ul>
          </Reveal>
        ))}
      </div>
    </Section>

    <div className="overflow-hidden border-y border-line py-5" aria-hidden="true">
      <div className="marquee">
        {[...all, ...all].map((t, i) => <span key={`${t}-${i}`} className="whitespace-nowrap px-6 font-display text-2xl font-bold text-muted">{t}</span>)}
      </div>
    </div>

    <Section id="habilidades" eyebrow="Herramientas" title="Habilidades y formación">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map(([group, items], i) => (
          <Reveal key={group} delay={i * 0.08} className="card p-5">
            <h3 className="font-display text-lg font-bold">{group}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">{items.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
          </Reveal>
        ))}
      </div>
      <ul className="mt-10 divide-y divide-line">
        {education.map(([year, title, place]) => (
          <li key={title} className="grid gap-1 py-4 sm:grid-cols-[6rem_1fr]">
            <span className="font-semibold text-teal">{year}</span>
            <span><span className="block font-semibold">{title}</span><span className="text-muted">{place}</span></span>
          </li>
        ))}
      </ul>
    </Section>
  </>
);

export default Experience;
