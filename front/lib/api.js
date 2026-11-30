const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

async function solicitar(ruta, opciones) {
    let respuesta;
    try {
        respuesta = await fetch(`${API_BASE_URL}${ruta}`, opciones);
    } catch {
        throw new Error(`No se pudo conectar con la API en ${API_BASE_URL}.`);
    }

    if (respuesta.status === 204) {
        return null;
    }

    let datos;
    try {
        datos = await respuesta.json();
    } catch {
        throw new Error(`La API respondió con un formato inválido (HTTP ${respuesta.status}).`);
    }

    if (!respuesta.ok) {
        throw new Error(datos.errores?.join(" ") || datos.error || `Error de API (HTTP ${respuesta.status}).`);
    }
    return datos;
}

function enviarJson(metodo, datos) {
    return {
        method: metodo,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos)
    };
}

export function listarProductos() {
    return solicitar("/api/productos");
}

export function crearProducto(producto) {
    return solicitar("/api/productos", enviarJson("POST", producto));
}

export function eliminarProducto(codigo) {
    return solicitar(`/api/productos/${encodeURIComponent(codigo)}`, { method: "DELETE" });
}

export function crearPedido(pedido) {
    return solicitar("/api/pedidos", enviarJson("POST", pedido));
}
