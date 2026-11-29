import type { ProjectFolderMetadata } from '../types';

const project: ProjectFolderMetadata = {
	slug: 'mercurio',
	number: '02',
	title: 'Mercurio',
	client: 'Proyecto conceptual de Gea Estudio',
	location: '',
	sector: 'Joyería',
	sectorEn: 'Jewellery',
	year: 2026,
	concept: true,
	description:
		'Una marca de joyería en plata fundida creada para explorar un lenguaje visual propio. Su logotipo nace del mercurio de la tabla periódica, Hg, número 80, con letras líquidas como el metal fundido. Dirección de arte, fotografía y campaña en vídeo, del taller de la pintora al museo.',
	subtitle: 'Marca conceptual de joyería en plata fundida.',
	services: [
		{
			type: 'Branding',
			gallery: 'branding',
			images: ['mercurio-logo-bn-cuadrado.jpg', 'mercurio-logo-version-1.jpg', 'mercurio-logo-version-2.jpg', 'mercurio-logo-version-3.jpg', 'mercurio-logo-version-4.jpg']
		},
		{
			type: 'Fotografía',
			gallery: 'fotografia',
			images: ['mercurio-01.jpg', 'mercurio-04.jpg', 'mercurio-05.jpg', 'mercurio-pendiente.jpg', 'mercurio-gargantilla.jpg', 'mercurio-02.jpg']
		},
		{
			type: 'Filmmaking',
			gallery: 'stack',
			videos: ['mercurio-campana-v2.mp4']
		}
	],
	gallery: {
		layouts: ['editorial', 'gallery', 'hero']
	},
	assetsFolder: '05-mercurio',
	coverImage: 'hero.jpg',
	logo: 'logo.svg',
	heroImage: 'hero.jpg',
	imageSize: 'small'
};

export default project;
