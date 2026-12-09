import { Suspense } from "react";
import Link from "next/link";
import CardCategoria from "@/components/CardCategoria";
import { getCategorias } from "@/lib/data/categorias";

export const dynamic = "force-dynamic";

export default function Page() {
    return (
        <main>

            <h1>Categorías</h1>

            <div className="acciones">
                <Link
                    href="/categorias/nueva"
                    className="boton"
                >
                    + Nueva categoría
                </Link>
            </div>

            <Suspense fallback={<p>Cargando categorías...</p>}>
                <Content />
            </Suspense>

        </main>
    );
}

async function Content() {

    const categorias = await getCategorias();

    if (!categorias) {
        return <p>Error al cargar las categorías.</p>;
    }

    return (
        <section className="listado">

            {categorias.map(categoria => (
                <CardCategoria
                    key={categoria.id}
                    categoria={categoria}
                />
            ))}

        </section>
    );
}