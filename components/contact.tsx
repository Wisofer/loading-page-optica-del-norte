'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { MapPin, Phone, Mail } from 'lucide-react';
import { WhatsAppIcon } from '@/components/whatsapp-icon';
import {
  BUSINESS_NAME,
  WHATSAPP_DIGITS,
  PHONE_MAIN_TEL,
  PHONE_MAIN_DISPLAY,
  PHONE_MOBILE_TEL,
  PHONE_MOBILE_DISPLAY,
  EMAIL,
  LOCATIONS,
} from '@/lib/business';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    quoteSubject: '',
    preferredDate: '',
    details: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const dateLine = formData.preferredDate
      ? `\nFecha preferida para visita: ${formData.preferredDate}`
      : '';

    const text = `
Hola,

Solicito cotización desde la web de ${BUSINESS_NAME}:

Nombre: ${formData.name}
Teléfono: ${formData.phone}
Email: ${formData.email}

Quiero cotizar: ${formData.quoteSubject}${dateLine}

Detalles adicionales:
${formData.details || '(Sin comentarios adicionales)'}
    `.trim();

    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/${WHATSAPP_DIGITS}?text=${encodedText}`, '_blank');

    setFormData({
      name: '',
      phone: '',
      email: '',
      quoteSubject: '',
      preferredDate: '',
      details: '',
    });
  };

  return (
    <section
      id="contact"
      className="scroll-mt-24 bg-background px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Solicita tu <span className="text-primary">cotización</span>
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Completa el formulario y te respondemos por WhatsApp con opciones y precios
            según lo que necesites.
          </p>
        </div>

        <div className="grid items-start lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-6">
            <Card className="p-6 bg-card border border-border hover:shadow-lg transition-shadow">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10">
                    <MapPin className="text-primary" size={24} />
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-bold text-foreground mb-4">Ubicaciones</h3>
                  <div className="space-y-5">
                    {LOCATIONS.map((loc, index) => (
                      <div
                        key={loc.title}
                        className={index > 0 ? 'border-t border-border pt-5' : undefined}
                      >
                        <h4 className="font-semibold text-foreground mb-1">{loc.title}</h4>
                        <p className="text-sm text-foreground/70">
                          {loc.lines.map((line, i) => (
                            <span key={`${loc.title}-${i}`}>
                              {line}
                              <br />
                            </span>
                          ))}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-card border border-border hover:shadow-lg transition-shadow">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10">
                    <Phone className="text-primary" size={24} />
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">Teléfono</h3>
                  <a
                    href={`tel:${PHONE_MAIN_TEL}`}
                    className="text-sm text-primary hover:underline"
                  >
                    {PHONE_MAIN_DISPLAY}
                  </a>
                  <span className="text-foreground/70"> · </span>
                  <a
                    href={`tel:${PHONE_MOBILE_TEL}`}
                    className="text-sm text-primary hover:underline"
                  >
                    {PHONE_MOBILE_DISPLAY}
                  </a>
                  <p className="text-xs text-foreground/70 mt-1">
                    WhatsApp al número móvil
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-card border border-border hover:shadow-lg transition-shadow">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10">
                    <Mail className="text-primary" size={24} />
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">Email</h3>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="text-sm text-primary hover:underline break-all"
                  >
                    {EMAIL}
                  </a>
                </div>
              </div>
            </Card>
          </div>

          <Card className="lg:col-span-2 gap-0 p-6 sm:p-8 bg-card border border-border">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Nombre completo *
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Tu nombre"
                    required
                    className="border-border"
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Teléfono *
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Tu número de contacto"
                    required
                    className="border-border"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Email *
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="tu@email.com"
                    required
                    className="border-border"
                  />
                </div>
                <div>
                  <label
                    htmlFor="quoteSubject"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    ¿Qué deseas cotizar? *
                  </label>
                  <Input
                    id="quoteSubject"
                    name="quoteSubject"
                    type="text"
                    value={formData.quoteSubject}
                    onChange={handleChange}
                    placeholder="Ej: marcos + lentes progresivos, examen de la vista…"
                    required
                    className="border-border"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="preferredDate"
                  className="block text-sm font-medium text-foreground mb-2"
                >
                  Fecha preferida para visitar el local{' '}
                  <span className="text-foreground/50 font-normal">(opcional)</span>
                </label>
                <Input
                  id="preferredDate"
                  name="preferredDate"
                  type="date"
                  value={formData.preferredDate}
                  onChange={handleChange}
                  className="border-border max-w-full md:max-w-xs"
                />
              </div>

              <div>
                <label
                  htmlFor="details"
                  className="block text-sm font-medium text-foreground mb-2"
                >
                  Detalles adicionales
                </label>
                <Textarea
                  id="details"
                  name="details"
                  value={formData.details}
                  onChange={handleChange}
                  placeholder="Prescripción aproximada, marca o estilo de marco, urgencia, etc."
                  rows={5}
                  className="border-border resize-none"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="inline-flex w-full items-center justify-center gap-2 bg-primary font-semibold text-primary-foreground hover:bg-primary/90"
              >
                <WhatsAppIcon size={20} className="text-primary-foreground" />
                Solicitar cotización por WhatsApp
              </Button>

              <p className="text-xs text-foreground/60 text-center">
                Al enviar, se abrirá WhatsApp con tu solicitud de cotización. Podrás
                revisarla antes de enviarla.
              </p>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
}
