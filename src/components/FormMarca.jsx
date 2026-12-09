import Link from "next/link";
import { crearMarca, modificarMarca } from "@/lib/actions/marcas";

export default function FormMarca({ marca = null }) {

    const accion = marca
        ? modificarMarca.bind(null, marca.id)
        : crearMarca;

    return (
        <form action={accion} className="formulario">

            <label htmlFor="nombre">Nombre</label>

            <input
                type="text"
                id="nombre"
                name="nombre"
                defaultValue={marca?.nombre || ""}
                required
            />

            <label htmlFor="pais">País</label>

            <input
                type="text"
                id="pais"
                name="pais"
                defaultValue={marca?.pais || ""}
            />

            <label htmlFor="descripcion">Descripción</label>

            <textarea
                id="descripcion"
                name="descripcion"
                rows="5"
                defaultValue={marca?.descripcion || ""}
            />

            <button type="submit">
                {marca ? "Guardar cambios" : "Crear marca"}
            </button>

            <Link
                href={marca ? `/marcas/${marca.id}` : "/marcas"}
                className="cancelar"
            >
                Cancelar
            </Link>

        </form>
    );
}