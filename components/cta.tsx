import { whatsappHref } from '@/lib/business';
import { WhatsAppIcon } from '@/components/whatsapp-icon';

export function CTA() {
  return (
    <section className="py-20 bg-primary/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-pretty">
          Agenda tu cita o consulta ahora
        </h2>
        <p className="text-xl text-foreground/60 mb-8 text-pretty">
          Contáctanos para programar tu examen de visión o para cualquier consulta sobre nuestros servicios
        </p>
        <a
          href={whatsappHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-8 py-4 text-lg font-medium text-primary-foreground transition hover:opacity-90"
        >
          <WhatsAppIcon size={22} className="text-primary-foreground" />
          Escribir por WhatsApp
        </a>
      </div>
    </section>
  );
}
