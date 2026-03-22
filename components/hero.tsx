'use client';

import Image from 'next/image';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { BUSINESS_TAGLINE, whatsappHref } from '@/lib/business';
import { WhatsAppIcon } from '@/components/whatsapp-icon';
import { cn } from '@/lib/utils';

const HERO_SLIDES = [
  {
    src: '/glasses-hero.jpg',
    alt: 'Lentes y estilo óptico — Centro Óptico del Norte',
  },
  {
    src: '/glasses-1.jpg',
    alt: 'Marcos clásicos y modernos',
  },
  {
    src: '/glasses-2.jpg',
    alt: 'Colección de gafas premium',
  },
  {
    src: '/glasses-3.jpg',
    alt: 'Lentes transparentes y tendencia',
  },
  {
    src: '/customer-happy.jpg',
    alt: 'Clientes satisfechos con su visión',
  },
] as const;

const ROTATE_MS = 3000;
const FLIP_MS = 900;

export function Hero() {
  const [active, setActive] = useState(0);
  const [flipping, setFlipping] = useState(false);
  const [flipTarget, setFlipTarget] = useState<number | null>(null);
  const [pageTurn, setPageTurn] = useState(false);
  const prefersReducedMotion = useRef(false);
  const activeRef = useRef(active);
  const flippingRef = useRef(false);

  activeRef.current = active;

  useLayoutEffect(() => {
    prefersReducedMotion.current = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
  }, []);

  const goToSlide = useCallback((next: number) => {
    const n = HERO_SLIDES.length;
    const normalized = ((next % n) + n) % n;
    if (normalized === activeRef.current || flippingRef.current) return;
    if (prefersReducedMotion.current) {
      setActive(normalized);
      return;
    }
    flippingRef.current = true;
    setFlipTarget(normalized);
    setFlipping(true);
    setPageTurn(false);
  }, []);

  useLayoutEffect(() => {
    if (!flipping || flipTarget === null) return;
    const id = requestAnimationFrame(() => {
      requestAnimationFrame(() => setPageTurn(true));
    });
    return () => cancelAnimationFrame(id);
  }, [flipping, flipTarget]);

  const onFlipEnd = useCallback(
    (e: React.TransitionEvent<HTMLDivElement>) => {
      if (e.propertyName !== 'transform') return;
      if (flipTarget === null) return;
      setActive(flipTarget);
      setFlipTarget(null);
      setFlipping(false);
      setPageTurn(false);
      flippingRef.current = false;
    },
    [flipTarget],
  );

  useEffect(() => {
    if (prefersReducedMotion.current) return;
    const id = window.setInterval(() => {
      const next = (activeRef.current + 1) % HERO_SLIDES.length;
      goToSlide(next);
    }, ROTATE_MS);
    return () => window.clearInterval(id);
  }, [goToSlide]);

  const slide = HERO_SLIDES[active];

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-50/50 to-transparent dark:from-primary/12" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 md:grid-cols-2 lg:px-8">
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-pretty text-5xl font-bold text-foreground md:text-6xl">
              Cuidamos tu visión con estilo
            </h1>
            <p className="text-pretty text-xl text-foreground/60">
              {BUSINESS_TAGLINE} Atención en Matagalpa y Managua: lentes, servicios y asesoría
              profesional.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-8 py-3 text-center font-medium text-primary-foreground transition hover:opacity-90"
            >
              <WhatsAppIcon size={20} className="text-primary-foreground" />
              Contactar por WhatsApp
            </a>
            <a
              href="#products"
              className="rounded-lg border-2 border-primary px-8 py-3 text-center font-medium text-primary transition hover:bg-primary hover:text-primary-foreground"
            >
              Ver productos
            </a>
          </div>

          <div className="flex gap-6 pt-8">
            <div>
              <div className="text-3xl font-bold text-primary">15+</div>
              <p className="text-sm text-foreground/60">Años de experiencia</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary">5000+</div>
              <p className="text-sm text-foreground/60">Clientes satisfechos</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary">100%</div>
              <p className="text-sm text-foreground/60">Garantía de calidad</p>
            </div>
          </div>
        </div>

        <div
          className="relative h-96 min-h-96 w-full md:h-[min(28rem,70vh)] md:min-h-[24rem]"
          style={{ perspective: '1500px' }}
        >
          <div className="relative h-full w-full shadow-2xl [transform-style:preserve-3d]">
            {!flipping || flipTarget === null ? (
              <div className="relative h-full w-full overflow-hidden rounded-2xl bg-muted">
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                  className="object-cover"
                />
              </div>
            ) : (
              <>
                {/* Página de abajo (la que se “descubre”) */}
                <div className="absolute inset-0 overflow-hidden rounded-2xl bg-muted shadow-inner">
                  <Image
                    src={HERO_SLIDES[flipTarget].src}
                    alt={HERO_SLIDES[flipTarget].alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                    priority={false}
                  />
                </div>
                {/* Página que gira (bisagra izquierda, como cuaderno) */}
                <div
                  className={cn(
                    'absolute inset-0 origin-left overflow-hidden rounded-2xl bg-muted',
                    'shadow-[4px_0_24px_rgba(0,0,0,0.12)] transition-[transform,box-shadow] ease-in-out',
                    pageTurn
                      ? '[transform:rotateY(-172deg)] shadow-[12px_0_40px_rgba(0,0,0,0.18)]'
                      : '[transform:rotateY(0deg)]',
                  )}
                  style={{
                    transformStyle: 'preserve-3d',
                    transitionDuration: `${FLIP_MS}ms`,
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                  }}
                  onTransitionEnd={onFlipEnd}
                >
                  <Image
                    src={HERO_SLIDES[active].src}
                    alt={HERO_SLIDES[active].alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </>
            )}
          </div>

          <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-2">
            {HERO_SLIDES.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goToSlide(i)}
                disabled={flipping}
                className={cn(
                  'h-2 rounded-full transition-all disabled:opacity-40',
                  i === active
                    ? 'w-6 bg-primary'
                    : 'w-2 bg-foreground/25 hover:bg-foreground/40',
                )}
                aria-label={`Ver imagen ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
