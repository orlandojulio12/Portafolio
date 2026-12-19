import { useState } from 'react';
import { FaWhatsapp, FaEnvelope, FaLinkedin, FaGithub } from 'react-icons/fa';
import Section from '../ui/Section';
import { profile, mainServices, extraServices, wa } from '../data';

const options = ['Oferta de empleo', ...[...mainServices, ...extraServices].map((x) => x.title), 'Otro'];

const channels = [
  [FaEnvelope, profile.email, `mailto:${profile.email}`],
  [FaWhatsapp, profile.phone, profile.whatsapp],
  [FaLinkedin, 'LinkedIn', profile.linkedin],
  [FaGithub, 'orlandojulio12', profile.github],
];

const Contact = () => {
  const [form, setForm] = useState({ name: '', topic: options[0], message: '' });
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const text = `Hola Orlando, soy ${form.name}. Te escribo por: ${form.topic}.\n${form.message}`;
    if (e.nativeEvent.submitter?.value === 'mail') {
      window.location.assign(`mailto:${profile.email}?subject=${encodeURIComponent(form.topic)}&body=${encodeURIComponent(text)}`);
    } else {
      window.open(wa(text), '_blank', 'noopener');
    }
  };

  return (
    <Section id="contacto" eyebrow="Contacto" title="Hablemos" intro="Busco un equipo o un proyecto donde aportar. Escribe tu mensaje y elige por dónde enviarlo.">
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <form onSubmit={submit} className="card space-y-4 p-6">
          <label className="block text-sm font-semibold">Tu nombre
            <input required autoComplete="name" value={form.name} onChange={set('name')} className="field" />
          </label>
          <label className="block text-sm font-semibold">Motivo
            <select value={form.topic} onChange={set('topic')} className="field">{options.map((o) => <option key={o}>{o}</option>)}</select>
          </label>
          <label className="block text-sm font-semibold">Mensaje
            <textarea required rows={4} value={form.message} onChange={set('message')} className="field" />
          </label>
          <div className="flex flex-wrap gap-3">
            <button type="submit" value="wa" className="btn-solid"><FaWhatsapp aria-hidden="true" /> Enviar por WhatsApp</button>
            <button type="submit" value="mail" className="btn-line"><FaEnvelope aria-hidden="true" /> Enviar por correo</button>
          </div>
        </form>
        <ul className="space-y-3">
          {channels.map(([Icon, label, href]) => (
            <li key={href}>
              <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="card flex items-center gap-4 p-5 transition hover:translate-x-1 hover:border-brand">
                <Icon className="shrink-0 text-xl text-brand" aria-hidden="true" /><span className="break-all">{label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
};

export default Contact;
