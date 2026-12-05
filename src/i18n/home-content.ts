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

// Home española: las seis áreas en las que interviene la dirección creativa de GEA.
// nameLines solo indica dónde puede partirse el nombre en dos líneas.
export const serviceBlocksContent = {
	es: [
		{
			id: 'concepto',
			nameLines: ['CONCEPTO Y', 'DIRECCIÓN CREATIVA'],
			description: 'Definimos la idea que da sentido al negocio y dirigimos su desarrollo de principio a fin.'
		},
		{
			id: 'identidad',
			nameLines: ['IDENTIDAD Y', 'PERSONALIDAD'],
			description: 'Construimos una identidad propia que refleja lo que hace diferente a cada negocio.'
		},
		{
			id: 'producto',
			nameLines: ['PRODUCTO Y', 'PRESENTACIÓN'],
			description:
				'Damos forma a cómo se presenta y se percibe cada producto, desde su selección hasta su packaging.'
		},
		{
			id: 'espacio',
			nameLines: ['ESPACIO Y', 'EXPERIENCIA'],
			description:
				'Creamos espacios y ambientes que transmiten la personalidad del negocio y hacen diferente la experiencia de quien lo visita.'
		},
		{
			id: 'imagen',
			nameLines: ['IMAGEN Y', 'CONTENIDO'],
			description:
				'Damos vida al universo del negocio mediante fotografía, vídeo, estilismo y dirección de arte.'
		},
		{
			id: 'digital',
			nameLines: ['PRESENCIA', 'DIGITAL'],
			description:
				'Trasladamos la personalidad del negocio al entorno digital a través de webs y otros soportes visuales.'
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
		eyebrow: 'DIFERENCIACIÓN · DIRECCIÓN CREATIVA',
		// Titular «No queremos que seas uno más.» repartido en líneas (el espacio final evita que se junten las palabras al leerlo)
		headline: ['No queremos ', 'que seas ', 'uno más.'],
		support: 'Queremos que tu negocio tenga algo que los demás no tienen. Una idea propia, una personalidad reconocible y una forma diferente de hacer las cosas.',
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
