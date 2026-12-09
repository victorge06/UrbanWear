import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServiceWorker from "@/components/ServiceWorker";

export const metadata = {
    title: "UrbanWear",
    description: "Tienda online de ropa y moda urbana"
};

export default function RootLayout({ children }) {
    return (
        <html lang="es">
            <body>

                <body>

                    <Header />

                    {children}

                    <Footer />

                    <ServiceWorker />

                </body>

            </body>
        </html>
    );
}