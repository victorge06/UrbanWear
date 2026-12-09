import { Suspense } from "react";
import Link from "next/link";
import CardMarca from "@/components/CardMarca";
import { getMarcas } from "@/lib/data/marcas";

export const dynamic = "force-dynamic";

export default function Page() {
    return (
        <main>

            <h1>Marcas</h1>

            <div className="acciones">
                <Link href="/marcas/nueva" className="boton">
                    + Nueva marca
                </Link>
            </div>

            <Suspense fallback={<p>Cargando marcas...</p>}>
                <Content />
            </Suspense>

        </main>
    );
}

async function Content() {

    const marcas = await getMarcas();

    if (!marcas) {
        return <p>Error al cargar las marcas.</p>;
    }

    return (
        <section className="listado">

            {marcas.map(marca => (
                <CardMarca
                    key={marca.id}
                    marca={marca}
                />
            ))}

        </section>
    );
}