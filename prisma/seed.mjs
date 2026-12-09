import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client.ts";
import { PrismaPg } from "@prisma/adapter-pg";

const connectionString = process.env.DATABASE_URL;

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });


// DECLARACIÓN DE DATOS

const marcas = [
    {
        nombre: "Nike",
        pais: "Estados Unidos",
        descripcion: "Marca de ropa y calzado deportivo."
    },
    {
        nombre: "Adidas",
        pais: "Alemania",
        descripcion: "Marca especializada en moda deportiva."
    },
    {
        nombre: "Zara",
        pais: "España",
        descripcion: "Marca de moda y ropa casual."
    },
    {
        nombre: "Levi's",
        pais: "Estados Unidos",
        descripcion: "Marca especializada en ropa vaquera."
    }
];


const categorias = [
    {
        nombre: "Casual",
        descripcion: "Ropa cómoda para el día a día."
    },
    {
        nombre: "Deportiva",
        descripcion: "Ropa para realizar actividades deportivas."
    },
    {
        nombre: "Verano",
        descripcion: "Prendas ligeras para temperaturas altas."
    },
    {
        nombre: "Invierno",
        descripcion: "Prendas de abrigo para temperaturas bajas."
    },
    {
        nombre: "Urbana",
        descripcion: "Ropa de estilo urbano y juvenil."
    }
];


const prendas = [
    {
        nombre: "Camiseta Oversize",
        descripcion: "Camiseta negra de algodón de corte amplio.",
        precio: 24.99,
        stock: 30
    },
    {
        nombre: "Sudadera Essentials",
        descripcion: "Sudadera gris con capucha.",
        precio: 49.99,
        stock: 20
    },
    {
        nombre: "Pantalón Cargo",
        descripcion: "Pantalón beige con bolsillos laterales.",
        precio: 39.99,
        stock: 15
    },
    {
        nombre: "Vaqueros 501",
        descripcion: "Pantalón vaquero azul de corte recto.",
        precio: 79.99,
        stock: 25
    },
    {
        nombre: "Camiseta Deportiva",
        descripcion: "Camiseta transpirable para entrenamiento.",
        precio: 29.99,
        stock: 40
    },
    {
        nombre: "Chaqueta Urbana",
        descripcion: "Chaqueta negra de estilo urbano.",
        precio: 59.99,
        stock: 10
    }
];


// CARGA DE DATOS

const load = async () => {
    try {

        const marcasCreadas = [];

        for (const marca of marcas) {
            const nuevaMarca = await prisma.marca.create({
                data: marca
            });

            marcasCreadas.push(nuevaMarca);
        }

        console.log("Añadidas las marcas");


        const categoriasCreadas = [];

        for (const categoria of categorias) {
            const nuevaCategoria = await prisma.categoria.create({
                data: categoria
            });

            categoriasCreadas.push(nuevaCategoria);
        }

        console.log("Añadidas las categorías");


        const relaciones = [
            [0, [0, 2, 4]],
            [1, [0, 3]],
            [2, [0, 4]],
            [3, [0, 4]],
            [0, [1, 2]],
            [2, [3, 4]]
        ];


        for (let i = 0; i < prendas.length; i++) {

            await prisma.prenda.create({
                data: {
                    ...prendas[i],

                    marcaId: marcasCreadas[relaciones[i][0]].id,

                    categorias: {
                        connect: relaciones[i][1].map(indice => ({
                            id: categoriasCreadas[indice].id
                        }))
                    }
                }
            });
        }

        console.log("Añadidas las prendas");

        console.log("Datos insertados correctamente");

    } catch (e) {

        console.error(e);
        process.exitCode = 1;

    } finally {

        await prisma.$disconnect();

    }
};

load();