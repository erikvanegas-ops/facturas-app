function formatoMoneda(valor) {
    return new Intl.NumberFormat("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0
    }).format(valor);
}

export default function Carrito({
    productos,
    nombreCliente,
    onNombreCliente,
    onCantidad,
    onEliminar,
    onConfirmar,
    total,
    enviando
}) {
    return (
        <section id="carrito" className="card p-3 p-lg-4 carrito">
            <h2 className="h4">Carrito</h2>
            {productos.length === 0 ? <p>El carrito está vacío.</p> : (
                <ul className="list-group mb-3">
                    {productos.map((producto) => (
                        <li className="list-group-item d-flex flex-wrap justify-content-between align-items-center gap-2" key={producto.codigo}>
                            <span className="fw-semibold">{producto.nombre} — {formatoMoneda(producto.valorunitario)}</span>
                            <div className="d-flex align-items-center gap-2">
                                <label className="form-label mb-0" htmlFor={`cantidad-${producto.codigo}`}>Cantidad</label>
                                <input
                                    className="form-control form-control-sm"
                                    id={`cantidad-${producto.codigo}`}
                                    type="number"
                                    min="1"
                                    max={producto.stock}
                                    style={{ width: "5rem" }}
                                    value={producto.cantidad}
                                    onChange={(evento) => onCantidad(producto.codigo, Number(evento.target.value))}
                                />
                                <button className="btn btn-outline-danger btn-sm" type="button" onClick={() => onEliminar(producto.codigo)}>
                                    Quitar
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
            <p className="fs-5 fw-bold text-end">Total: {formatoMoneda(total)}</p>
            <div className="mb-3">
                <label className="form-label fw-semibold" htmlFor="nombre-cliente">Nombre del cliente</label>
                <input
                    className="form-control"
                    id="nombre-cliente"
                    value={nombreCliente}
                    onChange={(evento) => onNombreCliente(evento.target.value)}
                    maxLength="120"
                    required
                />
            </div>
            <button className="btn btn-warning w-100" type="button" onClick={onConfirmar} disabled={enviando || !productos.length || !nombreCliente.trim()}>
                {enviando ? "Enviando..." : "Confirmar pedido"}
            </button>
        </section>
    );
}
