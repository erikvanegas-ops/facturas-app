"use client";

import { useState } from "react";

export default function Encabezado({ titulo = "CarVan" }) {
    const [logoDisponible, setLogoDisponible] = useState(true);

    return (
        <header className="encabezado">
            <div className="container d-flex flex-column align-items-center gap-3">
                <a className="logo-link" href="/" aria-label="Inicio">
                    {logoDisponible ? (
                        <img
                            className="logo-img"
                            src="/images/logoCarVan.png"
                            alt={titulo}
                            width="800"
                            height="186"
                            onError={() => setLogoDisponible(false)}
                        />
                    ) : (
                        <span className="logo-fallback">{titulo}</span>
                    )}
                </a>
                <nav className="menu" aria-label="Navegación principal">
                    <a className="btn" href="/">Inicio</a>
                    <a className="btn" href="/catalogo/">Catálogo</a>
                    <a className="btn" href="/admin/">Administración</a>
                </nav>
            </div>
        </header>
    );
}
