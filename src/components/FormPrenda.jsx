import Link from "next/link";
import {
    crearPrenda,
    modificarPrenda
} from "@/lib/actions/prendas";

export default function FormPrenda({
    marcas,
    categorias,
    prenda = null
}) {

    const accion = prenda
        ? modificarPrenda.bind(null, prenda.id)
        : crearPrenda;

    return (
        <form action={accion} className="formulario">

            <label htmlFor="nombre">Nombre</label>

            <input
                type="text"
                id="nombre"
                name="nombre"
                defaultValue={prenda?.nombre || ""}
                required
            />

            <label htmlFor="descripcion">Descripción</label>

            <textarea
                id="descripcion"
                name="descripcion"
                rows="5"
                defaultValue={prenda?.descripcion || ""}
            />

            <label htmlFor="precio">Precio (€)</label>

            <input
                type="number"
                id="precio"
                name="precio"
                min="0"
                step="0.01"
                defaultValue={prenda?.precio ?? ""}
                required
            />

            <label htmlFor="stock">Stock</label>

            <input
                type="number"
                id="stock"
                name="stock"
                min="0"
                step="1"
                defaultValue={prenda?.stock ?? ""}
                required
            />

            <label htmlFor="marcaId">Marca</label>

            <select
                id="marcaId"
                name="marcaId"
                defaultValue={prenda?.marcaId ?? ""}
            >

                <option value="">Sin marca</option>

                {marcas.map(marca => (
                    <option key={marca.id} value={marca.id}>
                        {marca.nombre}
                    </option>
                ))}

            </select>

            <fieldset className="opciones">

                <legend>Categorías</legend>

                {categorias.map(categoria => (
                    <label key={categoria.id}>

                        <input
                            type="checkbox"
                            name="categorias"
                            value={categoria.id}
                            defaultChecked={
                                prenda?.categorias.some(
                                    c => c.id === categoria.id
                                ) ?? false
                            }
                        />

                        {categoria.nombre}

                    </label>
                ))}

            </fieldset>

            {prenda?.foto && (
                <>
                    <label>Imagen actual</label>

                    <img
                        src={prenda.foto}
                        alt={prenda.nombre}
                        className="imagenFormulario"
                    />
                </>
            )}

            <label htmlFor="foto">
                {prenda ? "Cambiar imagen" : "Imagen de la prenda"}
            </label>

            <input
                type="file"
                id="foto"
                name="foto"
                accept="image/jpeg,image/png,image/webp"
            />

            <button type="submit">
                {prenda ? "Guardar cambios" : "Crear prenda"}
            </button>

            <Link
                href={prenda
                    ? `/prendas/${prenda.id}`
                    : "/prendas"}
                className="cancelar"
            >
                Cancelar
            </Link>

        </form>
    );
}