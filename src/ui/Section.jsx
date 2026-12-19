import Reveal from './Reveal';

const Section = ({ id, eyebrow, title, intro, children }) => (
  <section id={id} className="wrap py-16 sm:py-24">
    <Reveal>
      <p className="text-sm font-semibold uppercase tracking-widest text-teal">{eyebrow}</p>
      <h2 className="mt-2 font-display text-3xl font-bold sm:text-5xl">{title}</h2>
      {intro && <p className="mt-4 max-w-2xl text-lg text-muted">{intro}</p>}
    </Reveal>
    <div className="mt-10">{children}</div>
  </section>
);

export default Section;
