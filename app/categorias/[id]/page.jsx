import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategoria } from "@/lib/data/categorias";
import BotonEliminar from "@/components/BotonEliminar";
import { eliminarCategoria } from "@/lib/actions/categorias";

export const dynamic = "force-dynamic";

export default async function Page({ params }) {

    const { id } = await params;

    const categoria = await getCategoria(id);

    if (!categoria) {
        notFound();
    }

    return (
        <main>

            <h1>{categoria.nombre}</h1>

            <article className="detalle">

                <h2>Información de la categoría</h2>

                <p>{categoria.descripcion}</p>

                <p>Número de prendas: {categoria.prendas.length}</p>

                <h3>Prendas de la categoría</h3>

                <ul>
                    {categoria.prendas.map(prenda => (
                        <li key={prenda.id}>
                            <Link href={`/prendas/${prenda.id}`}>
                                {prenda.nombre}
                            </Link>
                        </li>
                    ))}
                </ul>

                <div className="accionesDetalle">

                    <Link
                        href={`/categorias/${categoria.id}/editar`}
                        className="boton editar"
                    >
                        Editar categoría
                    </Link>

                    <BotonEliminar
                        accion={eliminarCategoria.bind(null, categoria.id)}
                    />

                    <Link href="/categorias" className="boton">
                        Volver al listado
                    </Link>

                </div>

            </article>

        </main>
    );
}