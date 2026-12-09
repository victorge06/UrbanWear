import FormMarca from "@/components/FormMarca";
import { getMarca } from "@/lib/data/marcas";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function Page({ params }) {

    const { id } = await params;

    const marca = await getMarca(id);

    if (!marca) {
        notFound();
    }

    return (
        <main>
            <h1>Editar marca</h1>

            <FormMarca marca={marca} />
        </main>
    );
}