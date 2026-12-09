import FormPrenda from "@/components/FormPrenda";
import { getPrenda } from "@/lib/data/prendas";
import { getMarcas } from "@/lib/data/marcas";
import { getCategorias } from "@/lib/data/categorias";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function Page({ params }) {

    const { id } = await params;

    const prenda = await getPrenda(id);
    const marcas = await getMarcas();
    const categorias = await getCategorias();

    if (!prenda) {
        notFound();
    }

    if (!marcas || !categorias) {
        return <p>Error al cargar los datos.</p>;
    }

    return (
        <main>

            <h1>Editar prenda</h1>

            <FormPrenda
                prenda={prenda}
                marcas={marcas}
                categorias={categorias}
            />

        </main>
    );
}