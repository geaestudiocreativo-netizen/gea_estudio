import type { ProjectFolderMetadata } from '../types';

const project: ProjectFolderMetadata = {
	slug: 'gea-artesania',
	number: '05',
	title: 'Gea Artesanía',
	client: 'Gea Artesanía',
	location: 'Madrid, España',
	sector: 'Joyería artesanal',
	sectorEn: 'Handmade jewellery',
	year: 2023,
	description:
		'El origen de Gea: mi propia marca de pendientes de arcilla polimérica. Logotipo, fotografía de producto e Instagram; aquí aprendí a construir una marca desde cero.',
	subtitle: 'Universo visual para una marca de bisutería artesanal de edición limitada.',
	services: [
		// TODO
		{ type: 'Branding', gallery: 'branding', layout: 'branding-d', images: [
				'logo-gea-artesania.jpg', 'paleta-gea-artesania-v2.jpg', 'branding-05-luz.jpg', 'branding-02.jpg', 'revista-india.png'
			] },
		{ type: 'Fotografía', gallery: 'fotografia', images: [
				'IMG_0143.jpg', 'IMG_0568.jpg', 'IMG_0743.JPG', 'IMG_0856.jpg',
				'IMG_1886.JPG', 'IMG_2193.JPG', 'IMG_3467.JPG', 'IMG_4067.jpg',
				'IMG_4492.jpg', 'IMG_5191.jpg', 'IMG_5389.jpg', 'IMG_5542.jpg',
				'IMG_5690.jpg', 'IMG_7291.JPG', 'IMG_7812.JPG', 'IMG_7821.JPG',
				'IMG_8274.JPG', 'IMG_8832.JPG'
			] },
		{ type: 'Redes Sociales', gallery: 'redes-sociales', url: 'https://www.instagram.com/geartesania/', images: [
				'ig-mockup-perfil.jpg', 'ig_1.png'
			], videos: ['video-01.optimized.mp4', 'video-02.optimized.mp4', 'video-03.optimized.mp4'] }
	],
	gallery: {
		layouts: ['editorial', 'gallery', 'hero']
	},
	assetsFolder: '03-gea-artesania',
	coverImage: '/images/projects/03-gea-artesania/cover.jpg',
	logo: '/images/projects/03-gea-artesania/logo.png',
	heroImage: '/images/projects/03-gea-artesania/hero.jpg',
	imageSize: 'large',
	cardImage: '/images/projects/project-03.jpg'
};

export default project;
