import type { Locale } from './site';

// Página global de servicios (/servicios y /en/services).
// Las seis disciplinas comparten id con los bloques de la Home (serviceBlocksContent)
// para que cada bloque enlace a su apartado: /servicios#concepto, etc.

type Discipline = {
	id: string;
	title: string;
	text: string;
	examples: string[];
	image: string;
	alt: string;
	caption?: string;
	note?: string;
	layout: 'left' | 'right' | 'wide';
};

type ServicesPageCopy = {
	seo: { title: string; description: string };
	kicker: string;
	title: string;
	lead: string;
	body: string;
	introImage: string;
	introAlt: string;
	disciplinesLabel: string;
	disciplines: Discipline[];
	processLabel: string;
	processTitle: string;
	steps: { title: string; text: string }[];
	audienceLabel: string;
	audiences: { title: string; text: string }[];
	sectors: string;
	ctaTitle: string;
	ctaTitleAccent: string;
	ctaText: string;
	ctaButton: string;
	ctaHref: string;
};

export const servicesPageContent: Record<Locale, ServicesPageCopy> = {
	es: {
		seo: {
			title: 'Servicios de dirección creativa para negocios en Logroño | Gea Estudio',
			description:
				'Estudio de dirección creativa en Logroño, La Rioja. Concepto, identidad, producto, espacio, imagen y web para negocios que quieren transformarse o empezar de cero.'
		},
		kicker: 'Servicios · Logroño, La Rioja',
		title: 'Dirección creativa para negocios',
		lead: 'Imaginamos lo que tu negocio puede llegar a ser y dirigimos cada detalle para hacerlo realidad.',
		body:
			'No somos una agencia de marketing ni un estudio de interiorismo. Creamos una idea propia para cada negocio y conectamos todo lo necesario para que se note en cada parte: su identidad, sus productos, su espacio y su imagen.',
		introImage: '/images/projects/02-punto-g/branding/mesa-tartas.jpg',
		introAlt: 'Mesa con tartas de .G sobre mantel claro, con luz de tarde',
		disciplinesLabel: 'Seis disciplinas, una sola idea',
		disciplines: [
			{
				id: 'concepto',
				title: 'Concepto y dirección creativa',
				text: 'Definimos la idea que da sentido al negocio y dirigimos su desarrollo de principio a fin.',
				examples: ['Diagnóstico creativo', 'Concepto y universo', 'Naming', 'Dirección del proyecto completo'],
				image: '/images/projects/02-punto-g/branding/moodboard-g.jpg',
				alt: 'Moodboard del universo de .G con texturas, colores y referencias',
				caption: 'Moodboard · .G',
				layout: 'left'
			},
			{
				id: 'identidad',
				title: 'Identidad y personalidad',
				text: 'Construimos una identidad propia que refleja lo que hace diferente a cada negocio.',
				examples: ['Logotipo y sistema visual', 'Color y tipografía', 'Tono y personalidad', 'Papelería y rótulos'],
				image: '/images/projects/01-talleres-alonso/branding/real-rotulo.jpg',
				alt: 'Rótulo de Talleres Alonso en la fachada del taller',
				caption: 'Rótulo · Talleres Alonso',
				layout: 'right'
			},
			{
				id: 'producto',
				title: 'Producto y presentación',
				text: 'Damos forma a cómo se presenta y se percibe cada producto, desde su selección hasta su packaging.',
				examples: ['Packaging y etiquetas', 'Selección y presentación de producto', 'Cartas y catálogos', 'Tarjetas y piezas impresas'],
				image: '/images/projects/02-punto-g/branding/cajas.jpg',
				alt: 'Caja de tarta de .G con lazo azul en la mano',
				caption: 'Packaging · .G',
				layout: 'left'
			},
			{
				id: 'espacio',
				title: 'Espacio y experiencia',
				text: 'Creamos espacios y ambientes que transmiten la personalidad del negocio y hacen diferente la experiencia de quien lo visita.',
				examples: ['Decoración y ambiente', 'Escaparates', 'Fotocall', 'Experiencias para tus clientes'],
				note: 'No hacemos obra: cuando el proyecto la necesita, colaboramos con arquitectos, interioristas y técnicos.',
				image: '/images/services/espacio-escaparate.jpg',
				alt: 'Escaparate en fachada de piedra con cortina terracota y una joya sobre un pedestal',
				layout: 'right'
			},
			{
				id: 'imagen',
				title: 'Imagen y contenido',
				text: 'Damos vida al universo del negocio mediante fotografía, vídeo, estilismo y dirección de arte.',
				examples: ['Fotografía', 'Vídeo', 'Estilismo', 'Dirección de arte'],
				image: '/images/projects/05-mercurio/fotografia/mercurio-ancho-museo-v3.jpg',
				alt: 'Modelo con gargantilla de perlas de Mercurio sentada ante un cuadro',
				caption: 'Campaña · Mercurio',
				layout: 'wide'
			},
			{
				id: 'digital',
				title: 'Presencia digital',
				text: 'Trasladamos la personalidad del negocio al entorno digital a través de webs y otros soportes visuales.',
				examples: ['Diseño y desarrollo web', 'Soportes visuales', 'Coherencia con todo el universo'],
				image: '/images/projects/02-punto-g/web/web-sofa.jpg',
				alt: 'Persona navegando la web de .G en un portátil sobre un sofá',
				caption: 'Web · .G',
				layout: 'left'
			}
		],
		processLabel: 'Cómo trabajamos',
		processTitle: 'De la idea a la realidad',
		steps: [
			{ title: 'Conocer el negocio', text: 'Te visitamos, escuchamos y miramos qué lo hace único y qué no está funcionando.' },
			{ title: 'Desarrollar el concepto', text: 'Definimos la idea que guiará cada decisión, con referencias y una dirección clara.' },
			{ title: 'Dar forma a la propuesta', text: 'Diseñamos la identidad, el producto, el espacio o la imagen que el proyecto necesite.' },
			{ title: 'Hacerlo realidad', text: 'Acompañamos la puesta en marcha y coordinamos a los profesionales que hagan falta.' }
		],
		audienceLabel: 'Para quién trabajamos',
		audiences: [
			{
				title: 'Negocios que quieren evolucionar',
				text: 'Funcionan, pero sienten que su imagen, su espacio o su forma de presentarse se han quedado atrás.'
			},
			{
				title: 'Marcas que empiezan de cero',
				text: 'Proyectos que están naciendo y quieren construir su universo desde el principio, con una idea propia.'
			}
		],
		sectors: 'Cafeterías, restaurantes, pastelerías, tiendas, alojamientos, negocios de belleza y marcas de producto.',
		ctaTitle: 'Hablemos de tu',
		ctaTitleAccent: 'negocio',
		ctaText: 'No hace falta que sepas exactamente qué necesitas. Cuéntanos qué haces y lo vemos juntos.',
		ctaButton: 'Contar mi proyecto',
		ctaHref: '/#contact'
	},
	en: {
		seo: {
			title: 'Creative direction services for businesses in Logroño, Spain | Gea Studio',
			description:
				'Creative direction studio based in Logroño, La Rioja. Concept, identity, product, space, imagery and web for businesses that want to transform or start from scratch.'
		},
		kicker: 'Services · Logroño, La Rioja',
		title: 'Creative direction for businesses',
		lead: 'We imagine what your business could become and direct every detail to make it real.',
		body:
			'We are not a marketing agency or an interior design studio. We create an idea of its own for each business and connect everything it needs to show in every part: its identity, its products, its space and its imagery.',
		introImage: '/images/projects/02-punto-g/branding/mesa-tartas.jpg',
		introAlt: 'Table with .G cakes on a light tablecloth in afternoon light',
		disciplinesLabel: 'Six disciplines, one idea',
		disciplines: [
			{
				id: 'concepto',
				title: 'Concept and creative direction',
				text: 'We define the idea that gives the business its meaning and direct its development from start to finish.',
				examples: ['Creative diagnosis', 'Concept and universe', 'Naming', 'Direction of the whole project'],
				image: '/images/projects/02-punto-g/branding/moodboard-g.jpg',
				alt: 'Moodboard for the .G universe with textures, colours and references',
				caption: 'Moodboard · .G',
				layout: 'left'
			},
			{
				id: 'identidad',
				title: 'Identity and personality',
				text: 'We build an identity of its own that reflects what makes each business different.',
				examples: ['Logo and visual system', 'Colour and typography', 'Tone and personality', 'Stationery and signage'],
				image: '/images/projects/01-talleres-alonso/branding/real-rotulo.jpg',
				alt: 'Talleres Alonso sign on the garage facade',
				caption: 'Signage · Talleres Alonso',
				layout: 'right'
			},
			{
				id: 'producto',
				title: 'Product and presentation',
				text: 'We shape how each product is presented and perceived, from its selection to its packaging.',
				examples: ['Packaging and labels', 'Product selection and display', 'Menus and catalogues', 'Cards and printed pieces'],
				image: '/images/projects/02-punto-g/branding/cajas.jpg',
				alt: '.G cake box with a blue ribbon held in hand',
				caption: 'Packaging · .G',
				layout: 'left'
			},
			{
				id: 'espacio',
				title: 'Space and experience',
				text: 'We create spaces and atmospheres that convey the personality of the business and make the visit a different experience.',
				examples: ['Decoration and atmosphere', 'Shop windows', 'Photocall', 'Experiences for your customers'],
				note: 'We do not do building work: when a project needs it, we collaborate with architects, interior designers and technicians.',
				image: '/images/services/espacio-escaparate.jpg',
				alt: 'Shop window in a stone facade with a terracotta curtain and a jewel on a plinth',
				layout: 'right'
			},
			{
				id: 'imagen',
				title: 'Imagery and content',
				text: 'We bring the business universe to life through photography, video, styling and art direction.',
				examples: ['Photography', 'Video', 'Styling', 'Art direction'],
				image: '/images/projects/05-mercurio/fotografia/mercurio-ancho-museo-v3.jpg',
				alt: 'Model wearing the Mercurio pearl choker, seated before a painting',
				caption: 'Campaign · Mercurio',
				layout: 'wide'
			},
			{
				id: 'digital',
				title: 'Digital presence',
				text: 'We carry the personality of the business into the digital world through websites and other visual media.',
				examples: ['Web design and development', 'Visual media', 'Consistency with the whole universe'],
				image: '/images/projects/02-punto-g/web/web-sofa.jpg',
				alt: 'Person browsing the .G website on a laptop on a sofa',
				caption: 'Web · .G',
				layout: 'left'
			}
		],
		processLabel: 'How we work',
		processTitle: 'From idea to reality',
		steps: [
			{ title: 'Get to know the business', text: 'We visit, listen and look at what makes it unique and what is not working.' },
			{ title: 'Develop the concept', text: 'We define the idea that will guide every decision, with references and a clear direction.' },
			{ title: 'Shape the proposal', text: 'We design the identity, product, space or imagery the project needs.' },
			{ title: 'Make it real', text: 'We follow the launch through and coordinate whichever professionals are needed.' }
		],
		audienceLabel: 'Who we work with',
		audiences: [
			{
				title: 'Businesses ready to evolve',
				text: 'They work, but feel their image, their space or the way they present themselves has fallen behind.'
			},
			{
				title: 'Brands starting from scratch',
				text: 'New projects that want to build their universe from the beginning, around an idea of their own.'
			}
		],
		sectors: 'Cafés, restaurants, bakeries, shops, places to stay, beauty businesses and product brands.',
		ctaTitle: "Let's talk about your",
		ctaTitleAccent: 'business',
		ctaText: 'You do not need to know exactly what you need. Tell us what you do and we will work it out together.',
		ctaButton: 'Tell us about your project',
		ctaHref: '/en/#contact'
	}
};
