import Link from "next/link";

export default function Home() {
    return (
        <main className="inicio">

            <section className="hero">

                <p>MODA · ESTILO · PERSONALIDAD</p>

                <h1>Viste a tu manera</h1>

                <p>
                    Descubre nuestra colección de ropa
                    y encuentra tu propio estilo.
                </p>

                <Link href="/prendas" className="boton">
                    Explorar colección
                </Link>

            </section>

            <section className="listado">

                <Link href="/prendas" className="card">
                    <h2>Prendas</h2>
                    <p>Descubre nuestra colección de ropa.</p>
                </Link>

                <Link href="/marcas" className="card">
                    <h2>Marcas</h2>
                    <p>Conoce nuestras marcas de moda.</p>
                </Link>

                <Link href="/categorias" className="card">
                    <h2>Categorías</h2>
                    <p>Encuentra ropa para cada ocasión.</p>
                </Link>

            </section>

        </main>
    );
}