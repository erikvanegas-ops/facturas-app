function formatoMoneda(valor) {
    return new Intl.NumberFormat("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0
    }).format(valor);
}

const imagenesProducto = {
    PR001: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=700&q=80",
    PR002: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=700&q=80",
    PR003: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=700&q=80",
    PR004: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=700&q=80",
    PR005: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=700&q=80",
    PR006: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80",
    PR007: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=700&q=80",
    PR008: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=700&q=80"
};
const imagenGenerica = "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=700&q=80";

export default function TarjetaProducto({ producto, onAgregar }) {
    return (
        <article className="card tarjeta h-100">
            <div className="card-body p-0 d-flex flex-column">
                <img
                    className="tarjeta-imagen"
                    src={imagenesProducto[producto.codigo] || imagenGenerica}
                    alt={producto.nombre}
                    loading="lazy"
                    decoding="async"
                />
                <div className="d-flex justify-content-between align-items-start gap-2">
                    <h3 className="card-title h5">{producto.nombre}</h3>
                    <span className="badge text-bg-secondary">{producto.codigo}</span>
                </div>
                <p className="card-text">Unidades disponibles: {producto.stock}</p>
                <p className="precio fs-5 mt-auto">{formatoMoneda(producto.valorunitario)}</p>
                <button className="btn btn-success w-100" type="button" onClick={() => onAgregar(producto)} disabled={producto.stock < 1}>
                    Agregar al carrito
                </button>
            </div>
        </article>
    );
}
