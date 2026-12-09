'use server';

import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { subirImagen, eliminarImagen } from "@/lib/cloudinary";

export async function crearPrenda(formData) {

    const nombre = formData.get("nombre").trim();
    const descripcion = formData.get("descripcion").trim();
    const precio = Number(formData.get("precio"));
    const stock = Number(formData.get("stock"));
    const marcaId = formData.get("marcaId");
    const categorias = formData.getAll("categorias");
    const archivo = formData.get("foto");

    if (!nombre || !Number.isFinite(precio) || precio < 0 ||
        !Number.isInteger(stock) || stock < 0) {

        throw new Error("Los datos introducidos no son válidos");
    }

    const foto = await subirImagen(archivo);

    await prisma.prenda.create({
        data: {
            nombre: nombre,
            descripcion: descripcion,
            precio: precio,
            stock: stock,
            foto: foto,

            marcaId: marcaId ? Number(marcaId) : null,

            categorias: {
                connect: categorias.map(id => ({
                    id: Number(id)
                }))
            }
        }
    });

    revalidatePath("/prendas");
    revalidatePath("/marcas");
    revalidatePath("/categorias");

    redirect("/prendas");
}

export async function modificarPrenda(id, formData) {

    const nombre = formData.get("nombre").trim();
    const descripcion = formData.get("descripcion").trim();
    const precio = Number(formData.get("precio"));
    const stock = Number(formData.get("stock"));
    const marcaId = formData.get("marcaId");
    const categorias = formData.getAll("categorias");
    const archivo = formData.get("foto");

    if (!nombre || !Number.isFinite(precio) || precio < 0 ||
        !Number.isInteger(stock) || stock < 0) {

        throw new Error("Los datos introducidos no son válidos");
    }

    const prendaActual = await prisma.prenda.findUnique({
        where: {
            id: Number(id)
        }
    });

    if (!prendaActual) {
        throw new Error("La prenda no existe");
    }

    let foto = prendaActual.foto;

    if (archivo && archivo.size > 0) {
        foto = await subirImagen(archivo);
    }

    await prisma.prenda.update({
        where: {
            id: Number(id)
        },
        data: {
            nombre: nombre,
            descripcion: descripcion,
            precio: precio,
            stock: stock,
            foto: foto,

            marcaId: marcaId ? Number(marcaId) : null,

            categorias: {
                set: categorias.map(id => ({
                    id: Number(id)
                }))
            }
        }
    });

    if (prendaActual.foto && foto !== prendaActual.foto) {

        try {
            await eliminarImagen(prendaActual.foto);
        } catch (error) {
            console.error("Error al eliminar la imagen antigua:", error);
        }

    }

    revalidatePath("/prendas");
    revalidatePath(`/prendas/${id}`);
    revalidatePath("/marcas");
    revalidatePath("/categorias");

    redirect(`/prendas/${id}`);
}

export async function eliminarPrenda(id) {

    const prenda = await prisma.prenda.delete({
        where: {
            id: Number(id)
        }
    });

    if (prenda.foto) {

        try {
            await eliminarImagen(prenda.foto);
        } catch (error) {
            console.error("Error al eliminar la imagen:", error);
        }

    }

    revalidatePath("/prendas");
    revalidatePath("/marcas");
    revalidatePath("/categorias");

    redirect("/prendas");
}