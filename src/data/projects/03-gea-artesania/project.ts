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
				'tablero-01.jpg', 'tablero-02.jpg', 'tablero-03.jpg', 'tablero-04.jpg', 'tablero-05.jpg', 'tablero-06.jpg', 'tablero-07.jpg', 'tablero-08.jpg', 'tablero-09.jpg', 'tablero-10.jpg', 'tablero-11.jpg', 'tablero-12.jpg', 'tablero-13.jpg', 'tablero-14.jpg', 'tablero-15.jpg', 'tablero-16.jpg', 'tablero-17.jpg', 'tablero-18.jpg', 'tablero-19.jpg', 'tablero-20.jpg', 'tablero-21.jpg', 'tablero-22.jpg', 'tablero-23.jpg', 'tablero-24.jpg', 'tablero-25.jpg', 'tablero-26.jpg', 'tablero-27.jpg', 'tablero-28.jpg', 'tablero-29.jpg', 'tablero-30.jpg', 'tablero-31.jpg', 'tablero-32.jpg', 'tablero-33.jpg', 'tablero-34.jpg', 'tablero-35.jpg', 'tablero-36.jpg', 'tablero-37.jpg', 'tablero-38.jpg', 'tablero-39.jpg', 'tablero-40.jpg', 'tablero-41.jpg', 'tablero-42.jpg', 'tablero-43.jpg', 'tablero-44.jpg', 'tablero-45.jpg', 'tablero-46.jpg', 'tablero-47.jpg', 'tablero-48.jpg'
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
