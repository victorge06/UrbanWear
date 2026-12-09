export default function manifest() {

    return {
        name: "UrbanWear - Tienda de ropa",
        short_name: "UrbanWear",
        description: "Tu tienda de ropa y moda urbana",

        start_url: "/",
        scope: "/",
        display: "standalone",

        background_color: "#f5f1eb",
        theme_color: "#292521",

        lang: "es",

        icons: [
            {
                src: "/icons/icon-192.png",
                sizes: "192x192",
                type: "image/png"
            },
            {
                src: "/icons/icon-512.png",
                sizes: "512x512",
                type: "image/png"
            }
        ]
    };
}