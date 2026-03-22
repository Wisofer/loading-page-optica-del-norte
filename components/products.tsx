'use client';

import Image from 'next/image';
import { whatsappHref } from '@/lib/business';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

type Product = {
  id: number;
  name: string;
  /** Precio actual (en promo = precio de oferta) */
  price: string;
  /** Precio antes del descuento; se muestra tachado si hay promo */
  originalPrice?: string;
  image: string;
  category: string;
  /** Badge “En promoción” + precio tachado si lleva originalPrice */
  promo?: boolean;
};

function consultMessage(product: Product): string {
  if (product.promo && product.originalPrice) {
    return `Hola, quiero información sobre: ${product.name}. Antes ${product.originalPrice}, ahora en promoción ${product.price}.`;
  }
  return `Hola, quiero información sobre: ${product.name} (${product.price})`;
}

const products: Product[] = [
  {
    id: 1,
    name: 'Gafas Clásicas Negro',
    price: '$89,000',
    originalPrice: '$115,000',
    image: '/glasses-1.jpg',
    category: 'Marco',
    promo: true,
  },
  {
    id: 2,
    name: 'Gafas Tortuga Premium',
    price: '$125,000',
    image: '/glasses-2.jpg',
    category: 'Marco',
  },
  {
    id: 3,
    name: 'Gafas Transparentes Moderna',
    price: '$105,000',
    originalPrice: '$132,000',
    image: '/glasses-3.jpg',
    category: 'Marco',
    promo: true,
  },
  {
    id: 4,
    name: 'Marco metal plateado',
    price: '$98,000',
    image: '/glasses-2.jpg',
    category: 'Marco',
  },
  {
    id: 5,
    name: 'Lentes de sol polarizados',
    price: '$115,000',
    originalPrice: '$148,000',
    image: '/glasses-hero.jpg',
    category: 'Sol',
    promo: true,
  },
  {
    id: 6,
    name: 'Línea infantil flexible',
    price: '$75,000',
    image: '/glasses-1.jpg',
    category: 'Infantil',
  },
  {
    id: 7,
    name: 'Progresivos anti luz azul',
    price: '$185,000',
    originalPrice: '$235,000',
    image: '/glasses-3.jpg',
    category: 'Cristales',
    promo: true,
  },
  {
    id: 8,
    name: 'Clip-on magnético',
    price: '$45,000',
    image: '/glasses-1.jpg',
    category: 'Accesorio',
  },
];

export function Products() {
  return (
    <section id="products" className="scroll-mt-24 py-20 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Nuestros Productos
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Colección cuidadosamente seleccionada de marcos modernos y premium. Desliza para ver
            más.
          </p>
        </div>

        <div className="relative mx-auto max-w-6xl px-14 sm:px-16 md:px-20 lg:px-24">
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-3 md:-ml-4">
            {products.map((product) => (
              <CarouselItem
                key={product.id}
                className="pl-3 md:pl-4 basis-full sm:basis-1/2 lg:basis-1/3"
              >
                <div className="bg-card relative overflow-hidden rounded-xl border border-border transition-shadow duration-300 group flex h-full flex-col hover:shadow-lg">
                  <div className="relative h-56 overflow-hidden bg-muted sm:h-64">
                    <Image
                      src={product.image}
                      alt={
                        product.promo
                          ? `${product.name} — en promoción`
                          : product.name
                      }
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    {product.promo ? (
                      <span
                        className="pointer-events-none absolute right-2.5 top-2.5 z-[2] max-w-[calc(100%-1.25rem)] rounded-lg bg-[#ff1744] px-2 py-1 text-[10px] font-semibold leading-tight text-white shadow-[0_2px_10px_rgba(0,0,0,0.18)] ring-1 ring-white/35 dark:ring-white/20 sm:px-2.5 sm:py-1.5 sm:text-xs sm:font-bold"
                      >
                        En promoción
                      </span>
                    ) : null}
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="mb-2 text-sm font-medium text-primary">{product.category}</p>
                    <h3 className="mb-4 text-xl font-semibold text-foreground">{product.name}</h3>
                    <div className="mt-auto flex flex-wrap items-end justify-between gap-3">
                      <div className="flex min-w-0 flex-col gap-1">
                        {product.promo && product.originalPrice ? (
                          <span className="text-sm font-medium text-foreground/45 line-through decoration-foreground/35">
                            {product.originalPrice}
                          </span>
                        ) : null}
                        <span className="text-2xl font-bold text-primary">{product.price}</span>
                      </div>
                      <a
                        href={whatsappHref(consultMessage(product))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition shrink-0"
                      >
                        Consultar
                      </a>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious
            variant="outline"
            className="-left-10 top-[42%] z-10 size-9 border-border bg-background/95 shadow-md hover:bg-background sm:-left-12 md:-left-14 lg:-left-16 xl:-left-[5.25rem]"
          />
          <CarouselNext
            variant="outline"
            className="-right-10 top-[42%] z-10 size-9 border-border bg-background/95 shadow-md hover:bg-background sm:-right-12 md:-right-14 lg:-right-16 xl:-right-[5.25rem]"
          />
        </Carousel>
        </div>
      </div>
    </section>
  );
}
