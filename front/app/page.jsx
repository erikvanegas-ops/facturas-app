export default function Inicio() {
    return (
        <main className="container py-4 py-lg-5">
            <section className="card border-0 shadow-sm mb-5">
                <div className="card-body p-4 p-md-5">
                    <div className="row align-items-center g-4">
                        <div className="col-lg-8">
                            <span className="badge text-bg-warning mb-3">Consumo consciente</span>
                            <h1 className="display-5 fw-bold">Una mejor elección empieza en casa.</h1>
                            <p className="lead text-secondary">
                                Explora productos, compara precios y encuentra lo que necesitas para tu hogar.
                            </p>
                            <nav className="d-flex flex-wrap gap-2" aria-label="Secciones">
                                <a className="btn btn-success btn-lg" href="/catalogo/">Explorar catálogo</a>
                                <a className="btn btn-outline-success btn-lg" href="/admin/">Administrar productos</a>
                            </nav>
                        </div>
                        <div className="col-lg-4">
                            <div className="home-highlight rounded-4 p-4 text-center">
                                <p className="display-4 mb-2" aria-hidden="true">01</p>
                                <p className="h5 fw-bold mb-2">Compra con claridad</p>
                                <p className="mb-0">Consulta disponibilidad, precios y total antes de confirmar tu pedido.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="row g-3" aria-label="Beneficios">
                <div className="col-md-4">
                    <article className="home-feature card h-100 shadow-sm">
                        <div className="card-body">
                            <p className="text-success fw-bold mb-2">01 / Catálogo</p>
                            <h2 className="h5">Encuentra lo que buscas</h2>
                            <p className="text-secondary mb-0">Filtra productos por nombre, código y disponibilidad.</p>
                        </div>
                    </article>
                </div>
                <div className="col-md-4">
                    <article className="home-feature card h-100 shadow-sm">
                        <div className="card-body">
                            <p className="text-success fw-bold mb-2">02 / Carrito</p>
                            <h2 className="h5">Revisa tu pedido</h2>
                            <p className="text-secondary mb-0">Ajusta cantidades y consulta el total antes de confirmar.</p>
                        </div>
                    </article>
                </div>
                <div className="col-md-4">
                    <article className="home-feature card h-100 shadow-sm">
                        <div className="card-body">
                            <p className="text-success fw-bold mb-2">03 / Gestión</p>
                            <h2 className="h5">Administra fácilmente</h2>
                            <p className="text-secondary mb-0">Crea productos y mantén actualizado el inventario.</p>
                        </div>
                    </article>
                </div>
            </section>
        </main>
    );
}
