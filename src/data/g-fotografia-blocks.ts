// Maquetación de la Fotografía de .G: bloques a todo el ancho, filas, cuadradas y una parte tipo Pinterest
export const gPhotoBlocks = [
	{ type: 'wide', images: ['fotografia_tartas.JPG'] },
	{ type: 'row', images: ['fotografia_gabi_chocolates.JPG', 'fotografia_cheescake.JPG', 'fotografia_gabi_cocinando.JPG'] },
	{ type: 'squares', images: ['fotografia_oreo.JPG', 'tarta-triangulo-cacao.jpg'] },
	{ type: 'wide', images: ['fotografia_tarta_limon_entera.JPG'] },
	{ type: 'row', images: ['fotografia_tarta_limon.JPG', '1F0DD323-70D9-438E-A83D-CDAE288A2282_1_105_c.jpeg', '2C04F0F4-6BF0-4C96-B034-542F445DF07A_1_105_c.jpeg'] },
	{ type: 'pair', images: ['fotografia_7.JPG', 'FA3D8728-71B9-4FCC-8811-970F5B056D8A_1_105_c.jpeg'] },
	{ type: 'feature', images: ['6A45AB35-71A0-48B1-9ED1-B4A5AEF66EB7_1_105_c.jpeg', '2C61A4FD-3CEE-4856-A74F-4BD4EA0DA529_1_105_c.jpeg'] },
	{ type: 'centered', images: ['DC0BA698-9FE6-4A5A-A24E-7CEA32E7EDBC_1_105_c.jpeg'] },
	{ type: 'wide', images: ['fotografia_11.JPG'] },
	{ type: 'featureRev', images: ['0C1553AF-CF57-4534-93EE-FFE87D92C9D9_1_105_c.jpeg', 'D458DE10-3D64-4D6A-9994-AE20B026DCC4_1_105_c.jpeg'] },
	{ type: 'row', images: ['fotografia_cheescake2.JPG', 'fotografia_10.JPG', '5EA0B661-EE58-4561-A2DB-78E0FB9BF406_1_105_c.jpeg'] },
	{ type: 'pair', images: ['A28D67CA-930F-42F8-9BC6-3D51540A18CB_1_105_c.jpeg', 'F9C66D75-92A4-493C-B951-187D75707B19_1_105_c.jpeg'] }
] as const;

export const resolveGPhotoBlocks = (folder: string) =>
	gPhotoBlocks.map((block) => ({ type: block.type, images: block.images.map((name) => `${folder}/${name}`) }));
