import type { ProjectFolderMetadata } from '../types';

const project: ProjectFolderMetadata = {
	slug: 'glow',
	number: '03',
	title: 'GLOW22',
	client: 'GLOW22',
	location: 'Collado Villalba, Madrid',
	sector: 'Tienda de peluquería y cosmética',
	sectorEn: 'Hair and beauty shop',
	year: 2026,
	description:
		'Una tienda de peluquería y cosmética profesional que aún no existía. Diseñamos su logotipo, una firma geométrica en la que la W nace de dos 2, el 22 de su nombre, GLOW22, y la web con la que abre sus puertas.',
	subtitle:
		'Logotipo y web para una tienda de peluquería y cosmética profesional que aún no existía.',
	services: [
		{
			type: 'Branding',
			gallery: 'branding',
			layout: 'branding-b',
			images: [
				'glow-logo-transparente.png',
				'glow-w22-champu.jpg',
				'glow-pelo.jpg',
				'glow-silla-zoom.jpg'
			],
			videos: ['glow-logo-presentacion.mp4']
		},
		{
			type: 'Fotografía',
			gallery: 'fotografia',
			images: [
				'glow-foto-perfect-repair.jpg',
				'glow-foto-colorete.jpg',
				'glow-foto-estanteria.jpg',
				'glow-foto-laca.jpg',
				'glow-foto-champus.jpg'
			]
		},
		{
			type: 'Web',
			gallery: 'web',
			background: 'background_glow_blur.jpg',
			url: 'https://www.glow22.es',
			images: ['glow-web-brilla.jpg', 'glow-web-areas.jpg', 'glow-web-proximamente.jpg', 'glow-web-conocenos.jpg']
		}
	],
	gallery: {
		layouts: ['editorial', 'gallery', 'hero']
	},
	assetsFolder: '04-glow',
	coverImage: 'hero.jpg',
	logo: 'logo.svg',
	heroImage: 'hero.jpg',
	imageSize: 'medium'
};

export default project;
