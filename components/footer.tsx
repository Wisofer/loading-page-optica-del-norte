import Link from 'next/link';
import { Facebook, Instagram } from 'lucide-react';
import { BrandLogo } from '@/components/brand-logo';
import { WhatsAppIcon } from '@/components/whatsapp-icon';
import {
  BUSINESS_NAME,
  BUSINESS_TAGLINE,
  PHONE_MAIN_TEL,
  PHONE_MAIN_DISPLAY,
  PHONE_MOBILE_TEL,
  PHONE_MOBILE_DISPLAY,
  EMAIL,
  TIKTOK_URL,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  whatsappHref,
} from '@/lib/business';

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      width={20}
      height={20}
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-zinc-950 py-16 text-zinc-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="mb-4">
              <BrandLogo variant="footer" />
            </div>
            <p className="text-sm text-zinc-400">{BUSINESS_TAGLINE}</p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Enlaces</h4>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li>
                <Link href="#products" className="transition hover:text-zinc-50">
                  Productos
                </Link>
              </li>
              <li>
                <Link href="#services" className="transition hover:text-zinc-50">
                  Servicios
                </Link>
              </li>
              <li>
                <Link href="#about" className="transition hover:text-zinc-50">
                  Acerca
                </Link>
              </li>
              <li>
                <Link href="#testimonials" className="transition hover:text-zinc-50">
                  Testimonios
                </Link>
              </li>
              <li>
                <Link href="#contact" className="transition hover:text-zinc-50">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contacto</h4>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li>
                <a href={`tel:${PHONE_MAIN_TEL}`} className="transition hover:text-zinc-50">
                  {PHONE_MAIN_DISPLAY}
                </a>
              </li>
              <li>
                <a href={`tel:${PHONE_MOBILE_TEL}`} className="transition hover:text-zinc-50">
                  {PHONE_MOBILE_DISPLAY}
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className="break-all transition hover:text-zinc-50">
                  {EMAIL}
                </a>
              </li>
              <li>Matagalpa y Managua, Nicaragua</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Síguenos</h4>
            <div className="flex flex-col gap-3">
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-zinc-50"
              >
                <Facebook size={20} aria-hidden />
                Facebook
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-zinc-50"
              >
                <Instagram size={20} aria-hidden />
                Instagram
              </a>
              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-zinc-50"
              >
                <TikTokIcon />
                TikTok
              </a>
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-zinc-50"
              >
                <WhatsAppIcon size={20} />
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-zinc-800 pt-8 text-center text-sm text-zinc-500">
          <p>&copy; {new Date().getFullYear()} {BUSINESS_NAME}. Todos los derechos reservados.</p>
          <p className="mt-2 text-xs text-zinc-500">
            Desarrollado por{' '}
            <a
              href="https://www.cowib.es"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-zinc-200 no-underline transition hover:text-white hover:no-underline"
            >
              COWIB
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
