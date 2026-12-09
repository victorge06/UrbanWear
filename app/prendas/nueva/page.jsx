import FormPrenda from "@/components/FormPrenda";
import { getMarcas } from "@/lib/data/marcas";
import { getCategorias } from "@/lib/data/categorias";

export const dynamic = "force-dynamic";

export default async function Page() {

    const marcas = await getMarcas();
    const categorias = await getCategorias();

    if (!marcas || !categorias) {
        return <p>Error al cargar los datos.</p>;
    }

    return (
        <main>

            <h1>Nueva prenda</h1>

            <FormPrenda
                marcas={marcas}
                categorias={categorias}
            />

        </main>
    );
}