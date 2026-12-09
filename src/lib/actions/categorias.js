'use server';

import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function crearCategoria(formData) {

    const nombre = formData.get("nombre").trim();
    const descripcion = formData.get("descripcion").trim();

    if (!nombre) {
        throw new Error("El nombre es obligatorio");
    }

    await prisma.categoria.create({
        data: {
            nombre: nombre,
            descripcion: descripcion
        }
    });

    revalidatePath("/categorias");
    redirect("/categorias");
}

export async function modificarCategoria(id, formData) {

    const nombre = formData.get("nombre").trim();
    const descripcion = formData.get("descripcion").trim();

    if (!nombre) {
        throw new Error("El nombre es obligatorio");
    }

    await prisma.categoria.update({
        where: {
            id: Number(id)
        },
        data: {
            nombre: nombre,
            descripcion: descripcion
        }
    });

    revalidatePath("/categorias");
    revalidatePath("/prendas");

    redirect(`/categorias/${id}`);
}

export async function eliminarCategoria(id) {

    await prisma.categoria.delete({
        where: {
            id: Number(id)
        }
    });

    revalidatePath("/categorias");
    revalidatePath("/prendas");

    redirect("/categorias");
}