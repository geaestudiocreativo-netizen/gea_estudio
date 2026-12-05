import type { Locale } from '../i18n/site';

// Proyectos contados como historia (de arriba abajo) en lugar de pestañas por servicio.
// Solo los textos que Ángela ha dado o aprobado; si falta uno, ese capítulo no se muestra.

export type ProjectStory = {
	areas: string[];
	start: string;
	idea: string;
	ideaText: string;
	result?: string;
};

type StoryCopy = Record<Locale, ProjectStory>;

export const storyLabels: Record<Locale, { start: string; idea: string; making: string; result: string; areas: string }> = {
	es: { start: 'El punto de partida', idea: 'La idea', making: 'Cómo se hizo realidad', result: 'El resultado', areas: 'Áreas del proyecto' },
	en: { start: 'Where it began', idea: 'The idea', making: 'How it came to life', result: 'The result', areas: 'Project areas' }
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
			ideaText:
				'Una firma geométrica en la que la W nace de dos 2, el 22 de su nombre. A partir de ella, una imagen luminosa y cercana que se repite en cada pieza, de la tarjeta a la web.'
		},
		en: {
			areas: ['Identity and personality', 'Imagery and content', 'Digital presence'],
			start: 'A professional hair and beauty shop that did not exist yet: no visual identity, no imagery and no website.',
			idea: 'Shine, fearlessly.',
			ideaText:
				'A geometric signature in which the W is born from two 2s, the 22 in its name. From there, a bright, approachable look carried through every piece, from the business card to the website.'
		}
	}
};
