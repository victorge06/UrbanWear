'use server';

import prisma from '@/lib/prisma';

export async function getPrendas() {

    try {

        const prendas = await prisma.prenda.findMany({
            include: {
                marca: true,
                categorias: true
            }
        });

        return prendas;

    } catch (error) {

        console.error(error);
        return null;

    }
}

export async function getPrenda(id) {

    try {

        const prenda = await prisma.prenda.findUnique({
            where: {
                id: Number(id)
            },
            include: {
                marca: true,
                categorias: true
            }
        });

        return prenda;

    } catch (error) {

        console.error(error);
        return null;

    }
}