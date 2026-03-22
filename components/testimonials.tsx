import Image from 'next/image';
import { Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'María García',
    role: 'Cliente Regular',
    content: 'Excelente atención y productos de calidad. Los profesionales son muy atentos y recomiendo ampliamente este lugar.',
    rating: 5,
    avatar: '/avatar-1.jpg',
  },
  {
    id: 2,
    name: 'Carlos López',
    role: 'Cliente Regular',
    content: 'La mejor experiencia que he tenido en una óptica. Atención personalizada y resultados perfectos en mis lentes.',
    rating: 5,
    avatar: '/avatar-2.jpg',
  },
  {
    id: 3,
    name: 'Ana Rodríguez',
    role: 'Cliente Regular',
    content: 'Profesionales certificados y marcos de última moda. Definitivamente volveré para mi próxima compra.',
    rating: 5,
    avatar: '/avatar-3.jpg',
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="scroll-mt-24 py-20 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Lo que dicen nuestros clientes
          </h2>
          <p className="text-lg text-foreground/60">
            Testimonios de clientes satisfechos con nuestro servicio
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-card p-8 rounded-xl border border-border hover:shadow-lg transition-shadow"
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Content */}
              <p className="text-foreground/80 mb-6 italic">{testimonial.content}</p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-foreground/60">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
