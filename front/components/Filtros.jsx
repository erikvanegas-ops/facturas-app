export default function Filtros({ busqueda, onBusqueda, disponibilidad, onDisponibilidad }) {
    return (
        <section className="filtros mb-4" aria-label="Filtros de productos">
            <div className="flex-grow-1">
                <label className="form-label fw-semibold" htmlFor="filtro-busqueda">Buscar por nombre o código</label>
                <input
                    className="form-control"
                    id="filtro-busqueda"
                    value={busqueda}
                    onChange={(evento) => onBusqueda(evento.target.value)}
                />
            </div>
            <div className="flex-grow-1">
                <label className="form-label fw-semibold" htmlFor="filtro-disponibilidad">Disponibilidad</label>
                <select
                    className="form-select"
                    id="filtro-disponibilidad"
                    value={disponibilidad}
                    onChange={(evento) => onDisponibilidad(evento.target.value)}
                >
                    <option value="todos">Todos</option>
                    <option value="disponibles">Con stock</option>
                    <option value="agotados">Agotados</option>
                </select>
            </div>
        </section>
    );
}
