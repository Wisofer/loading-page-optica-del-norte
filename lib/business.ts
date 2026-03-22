/** Datos de contacto — Centro Óptico del Norte (Nicaragua) */

export const BUSINESS_NAME = 'Centro Óptico del Norte';
export const BUSINESS_TAGLINE = '¡Especialistas en calidad visual!';

export const LOGO_SRC = '/images/logo-removebg-preview.png';
export const LOGO_ALT =
  'Centro Óptico del Norte — logotipo: ojo estilizado con siglas CON';

/** Número usado en enlaces wa.me (móvil) */
export const WHATSAPP_DIGITS = '50584423550';

export function whatsappHref(prefill?: string): string {
  const base = `https://wa.me/${WHATSAPP_DIGITS}`;
  if (!prefill?.trim()) return base;
  return `${base}?text=${encodeURIComponent(prefill)}`;
}

export const PHONE_MAIN_TEL = '+50527726012';
export const PHONE_MAIN_DISPLAY = '+505 2772 6012';

export const PHONE_MOBILE_TEL = '+50584423550';
export const PHONE_MOBILE_DISPLAY = '+505 8442 3550';

export const EMAIL = 'centropticodelnorte@yahoo.com';

export const TIKTOK_URL = 'https://www.tiktok.com/@centro.optico.del.norte';

export const FACEBOOK_URL =
  'https://www.facebook.com/centropticodelnortematagalpa';

export const INSTAGRAM_URL =
  'https://www.instagram.com/centro_optico_del_norte';

export const LOCATIONS = [
  {
    title: 'Matagalpa',
    lines: ['Gasolinera Gas Central, 1/2 c. al este', 'Matagalpa, Nicaragua'],
  },
  {
    title: 'Managua',
    lines: ['Semáforos El Colonial, 2 cuadras y media al sur', 'Managua, Nicaragua'],
  },
] as const;
