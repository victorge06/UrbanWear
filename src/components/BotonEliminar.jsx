'use client';

export default function BotonEliminar({ accion }) {

    function confirmar(evento) {

        if (!window.confirm("¿Seguro que quieres eliminar este registro?")) {
            evento.preventDefault();
        }
    }

    return (
        <form action={accion} onSubmit={confirmar}>

            <button type="submit" className="boton eliminar">
                Eliminar
            </button>

        </form>
    );
}