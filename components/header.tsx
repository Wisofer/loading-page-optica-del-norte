'use client';

import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { BUSINESS_NAME, whatsappHref } from '@/lib/business';
import { BrandLogo } from '@/components/brand-logo';
import { ThemeToggle } from '@/components/theme-toggle';
import { WhatsAppIcon } from '@/components/whatsapp-icon';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { href: '#products', label: 'Productos' },
  { href: '#services', label: 'Servicios' },
  { href: '#about', label: 'Acerca' },
  { href: '#testimonials', label: 'Testimonios' },
  { href: '#contact', label: 'Contacto' },
] as const;

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = useCallback(() => setIsOpen(false), []);

  const handleInPageNav = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      if (!href.startsWith('#')) return;
      e.preventDefault();
      const id = href.slice(1);
      const el = document.getElementById(id);
      if (!el) return;

      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({
        behavior: reduce ? 'auto' : 'smooth',
        block: 'start',
      });
      window.history.replaceState(null, '', href);
      closeMenu();
    },
    [closeMenu],
  );

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b transition-[background-color,box-shadow,backdrop-filter] duration-300',
        scrolled
          ? 'border-border/80 bg-background/92 shadow-[0_8px_30px_-12px_rgba(15,23,42,0.12)] backdrop-blur-xl dark:shadow-[0_8px_30px_-12px_rgba(0,0,0,0.45)]'
          : 'border-border/50 bg-background/78 backdrop-blur-md',
      )}
    >
      <nav
        aria-label="Principal"
        className="mx-auto flex max-w-7xl min-h-[4rem] items-center justify-between gap-4 px-4 py-2 sm:min-h-[4.5rem] sm:px-6 lg:px-8"
      >
        <Link
          href="/"
          className="flex min-w-0 shrink-0 items-center rounded-lg outline-none ring-offset-background focus-visible:ring-2 focus-visible:ring-primary/50"
          aria-label={BUSINESS_NAME}
          onClick={closeMenu}
        >
          <BrandLogo variant="header" priority />
        </Link>

        {/* Desktop */}
        <div className="hidden flex-1 items-center justify-center md:flex">
          <ul className="flex items-center gap-0.5 rounded-full border border-border/60 bg-card/40 px-1 py-1 shadow-sm backdrop-blur-sm">
            {NAV_ITEMS.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={(e) => handleInPageNav(e, href)}
                  className="block rounded-full px-3 py-2 text-sm font-medium text-foreground/70 transition-colors hover:bg-primary/10 hover:text-primary lg:px-4"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#20BD5A] hover:shadow-md"
          >
            <WhatsAppIcon size={18} className="shrink-0 text-white" />
            WhatsApp
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
        <button
          type="button"
          onClick={() => setIsOpen((v) => !v)}
          className="inline-flex size-10 items-center justify-center rounded-xl border border-border/80 bg-card/80 text-foreground shadow-sm transition hover:bg-secondary"
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
          aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
        >
          {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
        </div>
      </nav>

      {/* Mobile */}
      <div
        id="mobile-nav"
        className={cn(
          'border-t border-border/80 bg-background/98 backdrop-blur-xl md:hidden',
          !isOpen && 'hidden',
        )}
      >
        <div className="mx-auto max-w-7xl space-y-1 px-4 py-4 sm:px-6">
          {NAV_ITEMS.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={(e) => handleInPageNav(e, href)}
              className="block rounded-xl px-4 py-3.5 text-base font-medium text-foreground/80 transition hover:bg-primary/8 hover:text-primary"
            >
              {label}
            </a>
          ))}
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3.5 text-base font-semibold text-white shadow-sm transition hover:bg-[#20BD5A]"
          >
            <WhatsAppIcon size={22} className="shrink-0 text-white" />
            WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
