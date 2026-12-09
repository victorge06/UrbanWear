import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true
});

export async function subirImagen(archivo) {

    if (!archivo || archivo.size === 0) {
        return null;
    }

    const tiposPermitidos = [
        "image/jpeg",
        "image/png",
        "image/webp"
    ];

    if (!tiposPermitidos.includes(archivo.type)) {
        throw new Error("Formato de imagen no permitido");
    }

    if (archivo.size > 2 * 1024 * 1024) {
        throw new Error("La imagen no puede superar los 2 MB");
    }

    const bytes = await archivo.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const resultado = await new Promise((resolve, reject) => {

        cloudinary.uploader.upload_stream(
            {
                folder: "urbanwear",
                resource_type: "image"
            },
            (error, resultado) => {

                if (error) {
                    reject(error);
                } else {
                    resolve(resultado);
                }

            }
        ).end(buffer);

    });

    return resultado.secure_url;
}

export default cloudinary;

export async function eliminarImagen(url) {

    if (!url) {
        return;
    }

    const imagen = new URL(url);

    const ruta = imagen.pathname.split("/upload/")[1];

    if (!ruta) {
        return;
    }

    const publicId = ruta
        .replace(/^v\d+\//, "")
        .replace(/\.[^/.]+$/, "");

    await cloudinary.uploader.destroy(publicId, {
        resource_type: "image",
        invalidate: true
    });
}