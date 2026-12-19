import { useState } from 'react';
import { FaWhatsapp, FaEnvelope, FaLinkedin, FaGithub, FaPaperPlane } from 'react-icons/fa';
import Section from '../ui/Section';
import { profile, mainServices, extraServices } from '../data';

const options = ['Oferta de empleo', ...[...mainServices, ...extraServices].map((x) => x.title), 'Otro'];

const channels = [
  [FaEnvelope, profile.email, `mailto:${profile.email}`],
  [FaWhatsapp, profile.phone, profile.whatsapp],
  [FaLinkedin, 'LinkedIn', profile.linkedin],
  [FaGithub, 'orlandojulio12', profile.github],
];

// FormSubmit reenvía el mensaje al correo. La primera vez hay que activar el enlace que llega a ese buzón.
const endpoint = `https://formsubmit.co/ajax/${profile.email}`;
const empty = { name: '', email: '', topic: options[0], message: '' };

const Contact = () => {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const honey = e.currentTarget.elements._honey.value;
    setStatus('sending');
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          Nombre: form.name,
          email: form.email,
          Motivo: form.topic,
          Mensaje: form.message,
          _subject: `Portafolio: ${form.topic} (${form.name})`,
          _template: 'table',
          _honey: honey,
        }),
      });
      const data = await res.json();
      if (!res.ok || String(data.success) !== 'true') throw new Error(data.message);
      setForm(empty);
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  return (
    <Section id="contacto" eyebrow="Contacto" title="Hablemos" intro="Busco un equipo o un proyecto donde aportar. Escríbeme y te respondo a tu correo.">
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <form onSubmit={submit} className="card space-y-4 p-6">
          <label className="block text-sm font-semibold">Tu nombre
            <input required autoComplete="name" value={form.name} onChange={set('name')} className="field" />
          </label>
          <label className="block text-sm font-semibold">Tu correo
            <input required type="email" autoComplete="email" value={form.email} onChange={set('email')} className="field" />
          </label>
          <label className="block text-sm font-semibold">Motivo
            <select value={form.topic} onChange={set('topic')} className="field">{options.map((o) => <option key={o}>{o}</option>)}</select>
          </label>
          <label className="block text-sm font-semibold">Mensaje
            <textarea required rows={4} value={form.message} onChange={set('message')} className="field" />
          </label>
          {/* trampa para bots: las personas no la ven */}
          <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          <button type="submit" disabled={status === 'sending'} className="btn-solid disabled:cursor-wait disabled:opacity-60">
            <FaPaperPlane aria-hidden="true" /> {status === 'sending' ? 'Enviando…' : 'Enviar mensaje'}
          </button>
          <p role="status" className="text-sm">
            {status === 'sent' && <span className="text-teal">Mensaje enviado. Gracias, te responderé pronto.</span>}
            {status === 'error' && <span>No se pudo enviar. Escríbeme a <a className="text-brand underline" href={`mailto:${profile.email}`}>{profile.email}</a> o por <a className="text-brand underline" href={profile.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>.</span>}
          </p>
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
