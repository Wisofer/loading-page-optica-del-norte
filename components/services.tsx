import { Eye, Wrench, Settings } from 'lucide-react';

const services = [
  {
    id: 1,
    name: 'Examen de Visión',
    description: 'Exámenes profesionales realizados por optometristas certificados con tecnología de última generación',
    icon: Eye,
  },
  {
    id: 2,
    name: 'Ajuste de Marcos',
    description: 'Ajuste profesional de tus gafas para garantizar comodidad y máxima claridad visual',
    icon: Wrench,
  },
  {
    id: 3,
    name: 'Reemplazo de Lentes',
    description: 'Cambio de cristales con prescripción personalizada en múltiples opciones de materiales',
    icon: Settings,
  },
];

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Nuestros Servicios
          </h2>
          <p className="text-lg text-foreground/60">
            Servicios ópticos profesionales para cuidar tu salud visual
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="bg-card p-8 rounded-xl border border-border hover:border-primary/30 transition-colors"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                  <Icon className="text-primary" size={24} />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{service.name}</h3>
                <p className="text-foreground/60">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
