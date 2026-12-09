import Link from "next/link";

export default function CardPrenda({ prenda }) {
    return (
        <article className="card">
            {prenda.foto && (
                <img
                    src={prenda.foto}
                    alt={prenda.nombre}
                    className="imagenProducto"
                />
            )}

            <h2>{prenda.nombre}</h2>

            <p>{prenda.descripcion}</p>

            <p>Precio: {prenda.precio.toFixed(2)} €</p>

            <p>Stock: {prenda.stock}</p>

            <p>Marca: {prenda.marca?.nombre || "Sin marca"}</p>

            <h3>Categorías</h3>

            <ul>
                {prenda.categorias.map(categoria => (
                    <li key={categoria.id}>
                        {categoria.nombre}
                    </li>
                ))}
            </ul>

            <Link href={`/prendas/${prenda.id}`} className="boton">
                Ver detalles
            </Link>

        </article>
    );
}