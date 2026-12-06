import type { Locale } from '../i18n/site';

// Proyectos contados como historia (de arriba abajo) en lugar de pestañas por servicio.
// Solo los textos que Ángela ha dado o aprobado; si falta uno, ese capítulo no se muestra.

export type StoryItem = {
	src: string;
	kind?: 'img' | 'video' | 'logo' | 'web';
	// Columnas en una rejilla de 12 (p. ej. '1 / 7') y fila; mismo número de fila = lado a lado.
	col: string;
	row: number;
	alt?: string;
	caption?: string;
	ratio?: string;
	shift?: string;
	align?: 'start' | 'center' | 'end';
	bg?: string;
};

export type StoryChapter = {
	word: string;
	side: 'left' | 'right';
	note?: string;
	link?: { href: string; label: string };
	items: StoryItem[];
};

export type ProjectStory = {
	chapters?: StoryChapter[];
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
			start: 'Una tienda de productos profesionales de peluquería y cosmética a punto de abrir en Collado Villalba. Tenía nombre, pero ni imagen ni encargo: nadie sabía todavía cómo quería verse.',
			idea: 'Dos 2, una W.',
			ideaLines: 'Brilla,\nsin\n*miedo*.',
			color: '#A9B5B0',
			result: 'GLOW22 abrió a finales de noviembre de 2026 con su marca en las tarjetas y en glow22.es.',
			display: 'GLOW22',
			meta: '(2026) Tienda de peluquería y cosmética',
			bigWords: ['dos 2,', 'una w.'],
			chapters: [
				{
					word: 'identidad',
					side: 'left',
					note: 'Logotipo con versiones para fondo claro y oscuro, y tarjetas de visita.',
					items: [
						{ src: '/images/projects/04-glow/branding/glow-logo-recorte.png', kind: 'logo', col: '3 / 11', row: 1, alt: 'Logotipo de GLOW22' },
						{ src: '/images/projects/04-glow/branding/glow-tarjetas-verde.jpg', col: '1 / 9', row: 2, alt: 'Tarjetas de visita de GLOW22 sobre fondo verde' },
						{ src: '/images/projects/04-glow/branding/glow-logo-presentacion.mp4', kind: 'video', col: '10 / 13', row: 2, ratio: '9 / 16', align: 'end', caption: 'Presentación del logotipo' },
						{ src: '/images/projects/04-glow/branding/glow-w22-champu.jpg', col: '4 / 13', row: 3, shift: 'clamp(48px, 8vw, 140px)', caption: 'Construcción del logotipo', alt: 'La W de GLOW22 construida a partir de dos 2' },
						{ src: '/images/projects/04-glow/branding/glow-versiones.jpg', col: '1 / 7', row: 4, shift: 'clamp(48px, 8vw, 140px)', caption: 'Versiones de color', alt: 'Versiones de color del logotipo' },
						{ src: '/images/projects/04-glow/branding/glow-silla-zoom.jpg', col: '9 / 12', row: 4, align: 'end' }
					]
				},
				{
					word: 'imagen',
					side: 'right',
					note: 'Fotografía de producto en la propia tienda.',
					items: [
						{ src: '/images/projects/04-glow/fotografia/glow-foto-estanteria.jpg', col: '1 / 6', row: 1 },
						{ src: '/images/projects/04-glow/fotografia/glow-foto-laca.jpg', col: '8 / 12', row: 1, shift: 'clamp(80px, 14vw, 240px)' },
						{ src: '/images/projects/04-glow/fotografia/glow-foto-champus.jpg', col: '4 / 9', row: 2, shift: 'clamp(48px, 8vw, 140px)' }
					]
				},
				{
					word: 'web',
					side: 'left',
					link: { href: 'https://www.glow22.es', label: 'glow22.es →' },
					items: [
						{ src: '/images/projects/04-glow/web/web-pagina-captura.jpg', kind: 'web', bg: '/images/projects/04-glow/web/web-fondo-bn.jpg', col: '1 / -1', row: 1, alt: 'Web de GLOW22' }
					]
				}
			],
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
				'Sin briefing, buscamos algo propio en lo que ya había. El 22 era el número favorito del dueño: en vez de esconderlo, lo convertimos en la firma. La W se construye con dos 2, y un detalle personal hace la marca reconocible.'
		},
		en: {
			areas: ['Identity and personality', 'Imagery and content', 'Digital presence'],
			start: 'A shop for professional hair and beauty products about to open in Collado Villalba, near Madrid. It had a name, but no image and no brief: nobody knew yet how it wanted to look.',
			idea: 'Two 2s, one W.',
			ideaLines: 'Shine,\nwithout\n*fear*.',
			color: '#A9B5B0',
			result: 'GLOW22 opened at the end of November 2026 with its brand on its business cards and at glow22.es.',
			display: 'GLOW22',
			meta: '(2026) Hair and beauty shop',
			bigWords: ['two 2s,', 'one w.'],
			chapters: [
				{
					word: 'identity',
					side: 'left',
					note: 'Logo with versions for light and dark backgrounds, and business cards.',
					items: [
						{ src: '/images/projects/04-glow/branding/glow-logo-recorte.png', kind: 'logo', col: '3 / 11', row: 1, alt: 'Logotipo de GLOW22' },
						{ src: '/images/projects/04-glow/branding/glow-tarjetas-verde.jpg', col: '1 / 9', row: 2, alt: 'GLOW22 business cards on a green background' },
						{ src: '/images/projects/04-glow/branding/glow-logo-presentacion.mp4', kind: 'video', col: '10 / 13', row: 2, ratio: '9 / 16', align: 'end', caption: 'Logo presentation' },
						{ src: '/images/projects/04-glow/branding/glow-w22-champu.jpg', col: '4 / 13', row: 3, shift: 'clamp(48px, 8vw, 140px)', caption: 'Logo construction', alt: 'The GLOW22 W built from two 2s' },
						{ src: '/images/projects/04-glow/branding/glow-versiones.jpg', col: '1 / 7', row: 4, shift: 'clamp(48px, 8vw, 140px)', caption: 'Colour versions', alt: 'Logo colour versions' },
						{ src: '/images/projects/04-glow/branding/glow-silla-zoom.jpg', col: '9 / 12', row: 4, align: 'end' }
					]
				},
				{
					word: 'imagery',
					side: 'right',
					note: 'Product photography in the shop itself.',
					items: [
						{ src: '/images/projects/04-glow/fotografia/glow-foto-estanteria.jpg', col: '1 / 6', row: 1 },
						{ src: '/images/projects/04-glow/fotografia/glow-foto-laca.jpg', col: '8 / 12', row: 1, shift: 'clamp(80px, 14vw, 240px)' },
						{ src: '/images/projects/04-glow/fotografia/glow-foto-champus.jpg', col: '4 / 9', row: 2, shift: 'clamp(48px, 8vw, 140px)' }
					]
				},
				{
					word: 'web',
					side: 'left',
					link: { href: 'https://www.glow22.es', label: 'glow22.es →' },
					items: [
						{ src: '/images/projects/04-glow/web/web-pagina-captura.jpg', kind: 'web', bg: '/images/projects/04-glow/web/web-fondo-bn.jpg', col: '1 / -1', row: 1, alt: 'GLOW22 website' }
					]
				}
			],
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
				'With no brief, we looked for something of its own in what was already there. 22 was the owner\'s favourite number: instead of hiding it, we made it the signature. The W is built from two 2s, and a personal detail makes the brand recognisable.'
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
