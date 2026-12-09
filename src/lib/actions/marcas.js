'use server';

import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function crearMarca(formData) {

    const nombre = formData.get("nombre").trim();
    const pais = formData.get("pais").trim();
    const descripcion = formData.get("descripcion").trim();

    if (!nombre) {
        throw new Error("El nombre es obligatorio");
    }

    await prisma.marca.create({
        data: {
            nombre: nombre,
            pais: pais,
            descripcion: descripcion
        }
    });

    revalidatePath("/marcas");
    redirect("/marcas");
}

export async function modificarMarca(id, formData) {

    const nombre = formData.get("nombre").trim();
    const pais = formData.get("pais").trim();
    const descripcion = formData.get("descripcion").trim();

    if (!nombre) {
        throw new Error("El nombre es obligatorio");
    }

    await prisma.marca.update({
        where: {
            id: Number(id)
        },
        data: {
            nombre: nombre,
            pais: pais,
            descripcion: descripcion
        }
    });

    revalidatePath("/marcas");
    revalidatePath("/prendas");

    redirect(`/marcas/${id}`);
}

export async function eliminarMarca(id) {

    await prisma.marca.delete({
        where: {
            id: Number(id)
        }
    });

    revalidatePath("/marcas");
    revalidatePath("/prendas");

    redirect("/marcas");
}