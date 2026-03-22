import Image from 'next/image';

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative h-96 rounded-2xl overflow-hidden">
            <Image
              src="/customer-happy.jpg"
              alt="Cliente feliz con sus gafas"
              fill
              className="object-cover"
            />
          </div>

          {/* Content */}
          <div className="space-y-6">
            <p className="text-sm font-semibold text-primary uppercase tracking-wide">
              ¡Especialistas en calidad visual!
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Acerca de nosotros
            </h2>
            <p className="text-lg text-foreground/70">
              Centro Óptico del Norte te acompaña con soluciones visuales de calidad en{' '}
              <strong>Matagalpa</strong> y <strong>Managua</strong>. Somos referencia en atención
              óptica y asesoría personalizada para toda la familia.
            </p>
            <p className="text-lg text-foreground/70">
              Nuestro equipo apuesta por la satisfacción y el bienestar visual de cada cliente,
              con exámenes y recomendaciones adaptadas a tus necesidades.
            </p>
            <p className="text-lg text-foreground/70">
              Amplia selección de marcos y cristales para que encuentres el estilo y la corrección
              que buscas.
            </p>

            <div className="grid grid-cols-3 gap-4 pt-8">
              <div className="bg-primary/10 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-primary">15+</div>
                <p className="text-sm text-foreground/60 mt-1">Años</p>
              </div>
              <div className="bg-primary/10 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-primary">5000+</div>
                <p className="text-sm text-foreground/60 mt-1">Clientes</p>
              </div>
              <div className="bg-primary/10 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-primary">100%</div>
                <p className="text-sm text-foreground/60 mt-1">Calidad</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
