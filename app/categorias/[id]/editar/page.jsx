import FormCategoria from "@/components/FormCategoria";
import { getCategoria } from "@/lib/data/categorias";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function Page({ params }) {

    const { id } = await params;

    const categoria = await getCategoria(id);

    if (!categoria) {
        notFound();
    }

    return (
        <main>

            <h1>Editar categoría</h1>

            <FormCategoria categoria={categoria} />

        </main>
    );
}