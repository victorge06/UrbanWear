import Link from "next/link";

export default function CardMarca({ marca }) {
    return (
        <article className="card">

            <h2>{marca.nombre}</h2>

            <p>País: {marca.pais}</p>

            <p>{marca.descripcion}</p>

            <p>Número de prendas: {marca.prendas.length}</p>

            <h3>Prendas</h3>

            <ul>
                {marca.prendas.map(prenda => (
                    <li key={prenda.id}>
                        {prenda.nombre}
                    </li>
                ))}
            </ul>

            <Link href={`/marcas/${marca.id}`} className="boton">
                Ver detalles
            </Link>

        </article>
    );
}