import { Suspense } from "react";
import Link from "next/link";
import CardPrenda from "@/components/CardPrenda";
import { getPrendas } from "@/lib/data/prendas";

export const dynamic = "force-dynamic";

export default function Page() {
    return (
        <main>

            <h1>Prendas de ropa</h1>

            <div className="acciones">
                <Link href="/prendas/nueva" className="boton">
                    + Nueva prenda
                </Link>
            </div>

            <Suspense fallback={<p>Cargando prendas...</p>}>
                <Content />
            </Suspense>

        </main>
    );
}

async function Content() {

    const prendas = await getPrendas();

    if (!prendas) {
        return <p>Error al cargar las prendas.</p>;
    }

    return (
        <section className="listado">

            {prendas.map(prenda => (
                <CardPrenda
                    key={prenda.id}
                    prenda={prenda}
                />
            ))}

        </section>
    );
}