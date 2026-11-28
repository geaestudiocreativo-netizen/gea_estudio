// Pies de foto de las galerías de branding (estilo revista).
// La clave es el final de la ruta de la imagen: carpeta del proyecto / sección / archivo.
// Solo llevan pie las piezas que explican un entregable; las imágenes de ambiente van sin pie.
import type { Locale } from '../i18n/site';

type Caption = { es: string; en: string };

const captions: Record<string, Caption> = {
	// Talleres Alonso
	'01-talleres-alonso/branding/02.jpg': { es: 'Logotipo', en: 'Logo' },
	'01-talleres-alonso/branding/real-polo-v2.jpg': { es: 'Uniforme bordado', en: 'Embroidered uniform' },
	'01-talleres-alonso/branding/real-fachada-v2.jpg': { es: 'Rotulación', en: 'Signage' },
	// .G
	'02-punto-g/branding/mesa-logo.jpg': { es: 'Logotipo', en: 'Logo' },
	'02-punto-g/branding/cajas.jpg': { es: 'Packaging', en: 'Packaging' },
	'02-punto-g/branding/pegatina.jpg': { es: 'Pegatina de cierre', en: 'Seal sticker' },
	// Gea Artesanía
	'03-gea-artesania/branding/branding-02.jpg': { es: 'Tarjeta de producto', en: 'Product card' },
	'03-gea-artesania/branding/branding-03-revista.png': { es: 'Catálogo editorial', en: 'Editorial catalogue' },
	// Glow
	'04-glow/branding/04-glow-w22.jpg': { es: 'Construcción del logotipo', en: 'Logo construction' },
};

export const getGalleryCaption = (src: string, locale: Locale = 'es') => {
	const path = decodeURIComponent(src);
	const key = Object.keys(captions).find((candidate) => path.endsWith(candidate));
	return key ? captions[key][locale] : undefined;
};

// Frase destacada que corta la galería de branding (una por proyecto).
// La clave es la carpeta del proyecto.
const statements: Record<string, Caption> = {
	'01-talleres-alonso': { es: 'Cuarenta años de oficio, ahora con una imagen a su altura.', en: 'Forty years of craft, now with an image to match.' },
	'02-punto-g': { es: 'Hechas a mano, pensadas para quedarse.', en: 'Handmade, designed to last.' },
	'04-glow': { es: 'Dos 22 que forman una firma.', en: 'Two 22s that make a signature.' }
};

export const getGalleryStatement = (src: string | undefined, locale: Locale = 'es') => {
	if (!src) return undefined;
	const path = decodeURIComponent(src);
	const key = Object.keys(statements).find((folder) => path.includes(`/${folder}/`));
	return key ? statements[key][locale] : undefined;
};
