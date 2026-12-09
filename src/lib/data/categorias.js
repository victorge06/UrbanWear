'use server';

import prisma from '@/lib/prisma';

export async function getCategorias() {

    try {

        const categorias = await prisma.categoria.findMany({
            include: {
                prendas: true
            }
        });

        return categorias;

    } catch (error) {

        console.error(error);
        return null;

    }
}

export async function getCategoria(id) {

    try {

        const categoria = await prisma.categoria.findUnique({
            where: {
                id: Number(id)
            },
            include: {
                prendas: true
            }
        });

        return categoria;

    } catch (error) {

        console.error(error);
        return null;

    }
}