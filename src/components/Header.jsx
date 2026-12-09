import Link from "next/link";

export default function Header() {
    return (
        <header className="cabecera">

            <Link href="/" className="logo">
                UrbanWear
            </Link>

            <nav>
                <Link href="/">Inicio</Link>
                <Link href="/prendas">Prendas</Link>
                <Link href="/marcas">Marcas</Link>
                <Link href="/categorias">Categorías</Link>
            </nav>

        </header>
    );
}