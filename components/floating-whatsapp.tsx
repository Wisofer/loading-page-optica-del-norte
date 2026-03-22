'use client';

import { whatsappHref } from '@/lib/business';
import { WhatsAppIcon } from '@/components/whatsapp-icon';

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappHref()}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-all hover:scale-110 hover:bg-[#20BD5A]"
      aria-label="Contactar por WhatsApp"
    >
      <WhatsAppIcon size={28} className="text-white" />
    </a>
  );
}
