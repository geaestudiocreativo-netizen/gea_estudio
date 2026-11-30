// Maquetación de la Fotografía de Gea Artesanía: bloques a todo el ancho, filas, cuadradas y una foto suelta
export const geaArtesaniaPhotoBlocks = [
	{ type: 'wide', images: ['gea-ancho-playa.jpg'] },
	{ type: 'row', images: ['IMG_0143.jpg', 'IMG_0568.jpg', 'IMG_5542.jpg'] },
	{ type: 'squares', images: ['IMG_0856.jpg', 'IMG_2193.JPG'] },
	{ type: 'feature', images: ['IMG_0743.JPG', 'IMG_5389.jpg'] },
	{ type: 'centered', images: ['IMG_7812.JPG'] },
	{ type: 'wide', images: ['gea-ancho-amatista.jpg'] },
	{ type: 'row', images: ['IMG_5191.jpg', 'IMG_4492.jpg', 'IMG_5690.jpg'] },
	{ type: 'pair', images: ['IMG_1886.JPG', 'IMG_4067.jpg'] },
	{ type: 'featureRev', images: ['IMG_8832.JPG', 'IMG_8274.JPG'] },
	{ type: 'centered', images: ['IMG_7821.JPG'] }
] as const;

export const resolveGeaArtesaniaPhotoBlocks = (folder: string) =>
	geaArtesaniaPhotoBlocks.map((block) => ({ type: block.type, images: block.images.map((name) => `${folder}/${name}`) }));
