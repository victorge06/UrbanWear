import Link from "next/link";
import { notFound } from "next/navigation";
import { getMarca } from "@/lib/data/marcas";
import BotonEliminar from "@/components/BotonEliminar";
import { eliminarMarca } from "@/lib/actions/marcas";

export const dynamic = "force-dynamic";

export default async function Page({ params }) {

    const { id } = await params;

    const marca = await getMarca(id);

    if (!marca) {
        notFound();
    }

    return (
        <main>

            <h1>{marca.nombre}</h1>

            <article className="detalle">

                <h2>Información de la marca</h2>

                <p>País: {marca.pais}</p>

                <p>{marca.descripcion}</p>

                <p>Número de prendas: {marca.prendas.length}</p>

                <h3>Prendas de la marca</h3>

                <ul>
                    {marca.prendas.map(prenda => (
                        <li key={prenda.id}>
                            <Link href={`/prendas/${prenda.id}`}>
                                {prenda.nombre}
                            </Link>
                        </li>
                    ))}
                </ul>

                <div className="accionesDetalle">

                    <Link
                        href={`/marcas/${marca.id}/editar`}
                        className="boton editar"
                    >
                        Editar marca
                    </Link>

                    <BotonEliminar
                        accion={eliminarMarca.bind(null, marca.id)}
                    />

                    <Link href="/marcas" className="boton">
                        Volver al listado
                    </Link>

                </div>

            </article>

        </main>
    );
}