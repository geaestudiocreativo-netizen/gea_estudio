import type { Locale } from '../i18n/site';

// Proyectos contados como historia (de arriba abajo) en lugar de pestañas por servicio.
// Solo los textos que Ángela ha dado o aprobado; si falta uno, ese capítulo no se muestra.

export type ProjectStory = {
	areas: string[];
	start: string;
	idea: string;
	// Frase de la idea en líneas escalonadas (\n) con *cursiva*, para el panel de color.
	ideaLines?: string;
	ideaText: string;
	// Color del panel de la idea (sacado de la propia marca).
	color?: string;
	// Apertura tipo revista: nombre grande abajo, miniaturas numeradas, palabras escalonadas.
	display?: string;
	meta?: string;
	words?: string;
	thumbs?: string[];
	slides?: string[];
	// Palabras gigantes en minúscula que parten la frase de la idea.
	bigWords?: string[];
	year?: string;
	place?: string;
	triple?: string[];
	bigImage?: string;
	bigAlt?: string;
	smallImage?: string;
	smallAlt?: string;
	smallCaption?: string;
	webUrl?: string;
	result?: string;
};

type StoryCopy = Record<Locale, ProjectStory>;

export const storyLabels: Record<Locale, { start: string; idea: string; web: string; making: string; result: string; areas: string }> = {
	es: { start: 'El punto de partida', idea: 'La idea', web: 'Ver web', making: 'Cómo se hizo realidad', result: 'El resultado', areas: 'Áreas del proyecto' },
	en: { start: 'Where it began', idea: 'The idea', web: 'View website', making: 'How it came to life', result: 'The result', areas: 'Project areas' }
};

// Cada bloque de imágenes del proyecto se presenta con el nombre de su área.
export const sectionArea: Record<Locale, Record<string, string>> = {
	es: {
		branding: 'Identidad y personalidad',
		fotografia: 'Imagen y contenido',
		filmmaking: 'Imagen y contenido',
		'redes-sociales': 'Imagen y contenido',
		web: 'Presencia digital'
	},
	en: {
		branding: 'Identity and personality',
		fotografia: 'Imagery and content',
		photography: 'Imagery and content',
		'social-media': 'Imagery and content',
		filmmaking: 'Imagery and content',
		'redes-sociales': 'Imagery and content',
		web: 'Digital presence'
	}
};

export const projectStories: Record<string, StoryCopy> = {
	glow: {
		es: {
			areas: ['Identidad y personalidad', 'Imagen y contenido', 'Presencia digital'],
			start: 'Una tienda de peluquería y cosmética profesional que aún no existía: sin nombre visual, sin imagen y sin web.',
			idea: 'Brilla, sin miedo.',
			ideaLines: 'Brilla,\nsin\n*miedo*.',
			color: '#A9B5B0',
			display: 'GLOW22',
			meta: '(2026) Tienda de peluquería y cosmética',
			bigWords: ['brilla,', 'sin miedo.'],
			year: '2026',
			place: 'Tienda de peluquería y cosmética\nCollado Villalba, Madrid',
			triple: ['identidad', 'imagen', 'web'],
			words: 'Identidad\n*Imagen*\nProducto\n*Web*',
			thumbs: ['/images/projects/04-glow/branding/06-glow-frasco.jpg', '/images/projects/04-glow/branding/glow-pelo.jpg', '/images/projects/04-glow/fotografia/glow-foto-colorete.jpg'],
			slides: ['/images/projects/04-glow/hero.jpg', '/images/projects/04-glow/branding/glow-pelo.jpg', '/images/projects/04-glow/fotografia/glow-foto-perfect-repair.jpg', '/images/projects/04-glow/fotografia/glow-foto-colorete.jpg'],
			bigImage: '/images/projects/04-glow/hero.jpg',
			bigAlt: 'Tijeras y plancha de pelo sobre una superficie metálica con luz de ventana',
			smallImage: '/images/projects/04-glow/branding/03-glow-champu.jpg',
			smallAlt: 'Espuma de champú sobre pelo mojado',
			smallCaption: 'La W nace de dos 2',
			webUrl: 'https://www.glow22.es',
			ideaText:
				'Una firma geométrica en la que la W nace de dos 2, el 22 de su nombre. A partir de ella, una imagen luminosa y cercana que se repite en cada pieza, de la tarjeta a la web.'
		},
		en: {
			areas: ['Identity and personality', 'Imagery and content', 'Digital presence'],
			start: 'A professional hair and beauty shop that did not exist yet: no visual identity, no imagery and no website.',
			idea: 'Shine, fearlessly.',
			ideaLines: 'Shine,\nwithout\n*fear*.',
			color: '#A9B5B0',
			display: 'GLOW22',
			meta: '(2026) Hair and beauty shop',
			bigWords: ['shine,', 'fearlessly.'],
			year: '2026',
			place: 'Hair and beauty shop\nCollado Villalba, Madrid',
			triple: ['identity', 'imagery', 'web'],
			words: 'Identity\n*Imagery*\nProduct\n*Web*',
			thumbs: ['/images/projects/04-glow/branding/06-glow-frasco.jpg', '/images/projects/04-glow/branding/glow-pelo.jpg', '/images/projects/04-glow/fotografia/glow-foto-colorete.jpg'],
			slides: ['/images/projects/04-glow/hero.jpg', '/images/projects/04-glow/branding/glow-pelo.jpg', '/images/projects/04-glow/fotografia/glow-foto-perfect-repair.jpg', '/images/projects/04-glow/fotografia/glow-foto-colorete.jpg'],
			bigImage: '/images/projects/04-glow/hero.jpg',
			bigAlt: 'Scissors and a hair straightener on a metal surface in window light',
			smallImage: '/images/projects/04-glow/branding/03-glow-champu.jpg',
			smallAlt: 'Shampoo foam on wet hair',
			smallCaption: 'The W is born from two 2s',
			webUrl: 'https://www.glow22.es',
			ideaText:
				'A geometric signature in which the W is born from two 2s, the 22 in its name. From there, a bright, approachable look carried through every piece, from the business card to the website.'
		}
	}
};

// Las seis áreas de Gea, en el orden de la página de Servicios, para filtros y etiquetas.
export const areaOrder = ['concepto', 'identidad', 'producto', 'espacio', 'imagen', 'digital'] as const;
export type AreaId = (typeof areaOrder)[number];

export const areaLabels: Record<Locale, Record<AreaId, string>> = {
	es: {
		concepto: 'Concepto',
		identidad: 'Identidad',
		producto: 'Producto',
		espacio: 'Espacio',
		imagen: 'Imagen y contenido',
		digital: 'Presencia digital'
	},
	en: {
		concepto: 'Concept',
		identidad: 'Identity',
		producto: 'Product',
		espacio: 'Space',
		imagen: 'Imagery and content',
		digital: 'Digital presence'
	}
};

const typeToArea: Record<string, AreaId> = {
	Branding: 'identidad',
	Fotografía: 'imagen',
	Filmmaking: 'imagen',
	'Redes Sociales': 'imagen',
	Web: 'digital',
	Papelería: 'producto',
	Decoración: 'espacio'
};

export const areasForServiceTypes = (types: string[]): AreaId[] => {
	const found = new Set(types.map((t) => typeToArea[t]).filter(Boolean));
	return areaOrder.filter((a) => found.has(a));
};
