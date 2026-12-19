import { Root as Accordion, AccordionItem, AccordionHeader, AccordionTrigger, AccordionContent } from '@animate-ui/react/primitives/radix-ui/accordion';
import { FaPlus } from 'react-icons/fa';
import Section from '../ui/Section';
import { faqs } from '../data';

const Faq = () => (
  <Section id="preguntas" eyebrow="Dudas comunes" title="Preguntas frecuentes">
    <Accordion type="single" collapsible className="space-y-3">
      {faqs.map(([q, a]) => (
        <AccordionItem key={q} value={q} className="card overflow-hidden">
          <AccordionHeader>
            <AccordionTrigger className="group flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left font-semibold">
              {q}
              <FaPlus aria-hidden="true" className="shrink-0 text-brand transition-transform group-data-[state=open]:rotate-45" />
            </AccordionTrigger>
          </AccordionHeader>
          <AccordionContent><p className="px-5 pb-5 text-muted">{a}</p></AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  </Section>
);

export default Faq;
