import Link from "next/link";
import { notFound } from "next/navigation";
import { getPrenda } from "@/lib/data/prendas";
import BotonEliminar from "@/components/BotonEliminar";
import { eliminarPrenda } from "@/lib/actions/prendas";

export const dynamic = "force-dynamic";

export default async function Page({ params }) {

    const { id } = await params;

    const prenda = await getPrenda(id);

    if (!prenda) {
        notFound();
    }

    return (
        <main>

            <h1>{prenda.nombre}</h1>

            <article className="detalle">

                <h2>Información de la prenda</h2>

                {prenda.foto && (
                    <img
                        src={prenda.foto}
                        alt={prenda.nombre}
                        className="imagenDetalle"
                    />
                )}

                <p>{prenda.descripcion}</p>

                <p>Precio: {prenda.precio.toFixed(2)} €</p>

                <p>Stock: {prenda.stock}</p>

                <p>Marca: {prenda.marca?.nombre || "Sin marca"}</p>

                <h3>Categorías</h3>

                <ul>
                    {prenda.categorias.map(categoria => (
                        <li key={categoria.id}>
                            {categoria.nombre}
                        </li>
                    ))}
                </ul>

                <div className="accionesDetalle">

                    <Link
                        href={`/prendas/${prenda.id}/editar`}
                        className="boton editar"
                    >
                        Editar prenda
                    </Link>

                    <BotonEliminar
                        accion={eliminarPrenda.bind(null, prenda.id)}
                    />

                    <Link href="/prendas" className="boton">
                        Volver al listado
                    </Link>

                </div>

            </article>

        </main>
    );
}