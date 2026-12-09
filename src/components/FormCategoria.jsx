import Link from "next/link";
import {
    crearCategoria,
    modificarCategoria
} from "@/lib/actions/categorias";

export default function FormCategoria({ categoria = null }) {

    const accion = categoria
        ? modificarCategoria.bind(null, categoria.id)
        : crearCategoria;

    return (
        <form action={accion} className="formulario">

            <label htmlFor="nombre">Nombre</label>

            <input
                type="text"
                id="nombre"
                name="nombre"
                defaultValue={categoria?.nombre || ""}
                required
            />

            <label htmlFor="descripcion">Descripción</label>

            <textarea
                id="descripcion"
                name="descripcion"
                rows="5"
                defaultValue={categoria?.descripcion || ""}
            />

            <button type="submit">
                {categoria
                    ? "Guardar cambios"
                    : "Crear categoría"}
            </button>

            <Link
                href={categoria
                    ? `/categorias/${categoria.id}`
                    : "/categorias"}
                className="cancelar"
            >
                Cancelar
            </Link>

        </form>
    );
}