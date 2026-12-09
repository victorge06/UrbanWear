'use server';

import prisma from '@/lib/prisma';

export async function getMarcas() {

    try {

        const marcas = await prisma.marca.findMany({
            include: {
                prendas: true
            }
        });

        return marcas;

    } catch (error) {

        console.error(error);
        return null;

    }
}

export async function getMarca(id) {

    try {

        const marca = await prisma.marca.findUnique({
            where: {
                id: Number(id)
            },
            include: {
                prendas: true
            }
        });

        return marca;

    } catch (error) {

        console.error(error);
        return null;

    }
}