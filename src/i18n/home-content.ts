import type { Locale } from './site';

export const heroContent = {
	es: {
		eyebrow: 'GEA ESTUDIO · DIRECCIÓN CREATIVA',
		headingMain: 'Transformamos negocios en universos creativos.',
		headingSecondary:
			'Conectamos identidad, producto, espacio y experiencia para descubrir todo lo que un negocio puede llegar a ser y convertirlo en algo único.',
		primaryImageAlt: 'Ángela Contreras, directora creativa de GEA, revisando un libro de diseño en el estudio',
		secondaryImageAlt: 'Mujer con una orquídea moteada junto al rostro'
	},
	en: {
		eyebrow: 'CREATIVE STUDIO',
		headingMain: 'We create visual universes for brands',
		headingSecondary:
			'Everything visual for your brand in one studio: web design, photography, video, social media and branding.',
		primaryImageAlt: 'Ángela, founder of Gea, looking through a design book in the studio',
		secondaryImageAlt: 'Woman holding a spotted orchid to her face'
	}
} as const;

export const servicesSectionContent = {
	es: {
		heading: 'QUÉ',
		headingBreak: 'HACEMOS',
		headingAria: 'Ver servicios',
		serviceAriaPrefix: 'Ver servicio de'
	},

	en: {
		heading: 'WHAT',
		headingBreak: 'WE DO',
		headingAria: 'View services',
		serviceAriaPrefix: 'View'
	}
} as const;

// Home española: tres bloques que explican cómo trabaja GEA (sustituyen a los seis servicios).
export const serviceBlocksContent = {
	es: [
		{
			id: 'pensamos',
			nameLines: ['PENSAMOS'],
			title: 'Concepto y dirección creativa',
			description:
				'Encontramos la idea que define cada negocio y construimos una visión creativa que guía toda su transformación.'
		},
		{
			id: 'construimos',
			nameLines: ['CONSTRUIMOS'],
			title: 'Identidad, producto, espacio y experiencia',
			description:
				'Damos forma a cada elemento del negocio para construir un universo propio, coherente y reconocible.'
		},
		{
			id: 'visibilidad',
			nameLines: ['DAMOS FORMA', 'Y VISIBILIDAD'],
			title: 'Fotografía, contenido y presencia digital',
			description:
				'Hacemos visible ese universo a través de imágenes, narrativas visuales y experiencias digitales.'
		}
	]
} as const;

export const projectsSectionContent = {
	es: {
		title: 'PROYECTOS',
		carouselLabel: 'Carrusel de proyectos',
		cta: 'Ver todos los proyectos',
		ctaAria: 'Ver todos los proyectos'
	},
	en: {
		title: 'PROJECTS',
		carouselLabel: 'Project portfolio carousel',
		cta: 'View projects',
		ctaAria: 'View projects'
	}
} as const;

export const aboutSectionContent = {
	es: {
		title: 'SOBRE GEA',
		titleAria: 'Sobre GEA',
		intro: 'Soy Ángela Contreras,',
		introSecondLine: 'fundadora y directora creativa de GEA.',
		context:
			'Vengo de la ingeniería y la tecnología, pero siempre he necesitado crear y dar forma a las ideas de una manera más libre.',
		statement: 'GEA nace de esa mezcla entre lo técnico y lo creativo.',
		body:
			'Empecé con mi propia marca, Gea Artesanía, y ahí aprendí que un negocio se recuerda cuando todas sus partes cuentan lo mismo.',
		disciplines: 'Hoy creo y dirijo universos creativos para que otros negocios lo consigan.',
		contactTitle: '¿Hablamos sobre tu proyecto?',
		contactButton: '¿HABLAMOS DE TU PROYECTO?',
		contactButtonAria: '¿HABLAMOS DE TU PROYECTO?'
	},
	en: {
		title: 'ABOUT GEA',
		titleAria: 'About Gea',
		intro: 'I am Ángela,',
		introSecondLine: 'the person behind Gea Studio.',
		context:
			'I come from engineering and technology, but I have always needed to create and shape ideas in a freer way.',
		statement: 'Gea was born from that mix of the technical and the creative.',
		body:
			'That is why I take care of everything visual for your brand:',
		disciplines: 'branding, web, photography, filmmaking, and creative direction.',
		contactTitle: 'Shall we talk?',
		contactButton: 'Contact',
		contactButtonAria: 'Contact'
	}
} as const;

export const footerContent = {
	es: {
		instagramAria: 'Instagram de Gea Studio',
		footerNavAria: 'Enlaces de pie de pagina',
		privacy: 'POLITICA DE PRIVACIDAD'
	},
	en: {
		instagramAria: 'Gea Studio Instagram',
		footerNavAria: 'Footer links',
		privacy: 'PRIVACY POLICY'
	}
} as const;

export const visualChapterContent = {
	es: {
		ariaLabel: 'Capítulo visual',
		heading: 'DIRECCIÓN CREATIVA',
		lines: ['Ni una agencia de marketing.', 'Ni un estudio de interiorismo.'],
		support: 'En GEA imaginamos cómo puede llegar a ser tu negocio y hacemos realidad esa visión. Creamos su identidad, definimos cómo presentar sus productos, diseñamos su universo visual y dirigimos cada detalle, desde la fotografía y el packaging hasta su espacio y comunicación.'
	},
	en: {
		ariaLabel: 'Visual chapter',
		heading: 'What we do',
		lines: ['Six disciplines.', 'One visual universe.'],
		support: 'Everything visual for your brand, in one studio.'
	}
} as const;

export const serviceMarqueeContent = {
	es: {
		eyebrow: 'UN NEGOCIO NO SOLO',
		headline: ['SE DISEÑA.', 'SE DIRIGE.'],
		support: 'Cada foto, cada vídeo y cada pieza nacen de la misma idea. Dirigir es cuidar que esa idea llegue entera a todo lo que el cliente ve y toca.',
		films: [
			{ title: 'Campaña de marca', meta: 'Mercurio, proyecto conceptual' },
			{ title: 'Filmmaking', meta: '' },
			{ title: 'Fotografía', meta: '' },
			{ title: 'Redes sociales', meta: '' }
		]
	},
	en: {
		eyebrow: 'A BRAND IS NOT ONLY',
		headline: ['DESIGNED.', 'IT IS BUILT.'],
		support: 'Through creative direction and branding, we shape your brand visual universe.',
		films: [
			{ title: 'Brand campaign', meta: '' },
			{ title: 'Filmmaking', meta: '' },
			{ title: 'Photography', meta: '' },
			{ title: 'Social media', meta: '' }
		]
	}
} as const;

export const videoContent = {
	es: {
		sectionLabel: 'Vídeos',
		labels: ['Filmmaking', 'Sesión de fotos', 'Contenido para IG']
	},
	en: {
		sectionLabel: 'Videos',
		labels: ['Filmmaking', 'Photoshoot', 'Content for Instagram']
	}
} as const;
