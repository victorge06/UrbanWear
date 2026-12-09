import Link from "next/link";

export default function CardCategoria({ categoria }) {
    return (
        <article className="card">

            <h2>{categoria.nombre}</h2>

            <p>{categoria.descripcion}</p>

            <p>Número de prendas: {categoria.prendas.length}</p>

            <h3>Prendas</h3>

            <ul>
                {categoria.prendas.map(prenda => (
                    <li key={prenda.id}>
                        {prenda.nombre}
                    </li>
                ))}
            </ul>

            <Link
                href={`/categorias/${categoria.id}`}
                className="boton"
            >
                Ver detalles
            </Link>

        </article>
    );
}