import * as repositorio from "../repositorios/pedidoRepositorio.js";

function validar(datos) {
    const errores = [];

    if (typeof datos.nombre_cliente !== "string" || datos.nombre_cliente.trim() === "" || datos.nombre_cliente.trim().length > 120) {
        errores.push("El nombre del cliente es obligatorio y no puede superar 120 caracteres.");
    }
    if (typeof datos.fecha !== "string" || datos.fecha.trim() === "" || !Number.isFinite(Date.parse(datos.fecha))) {
        errores.push("La fecha del pedido no es valida.");
    }
    if (typeof datos.total !== "number" || !Number.isFinite(datos.total) || datos.total < 0) {
        errores.push("El total debe ser un numero mayor o igual que cero.");
    }

    return errores;
}

export function listarPedidos() {
    return repositorio.listar();
}

export function obtenerPedido(id) {
    const numero = Number(id);
    if (!Number.isSafeInteger(numero) || numero < 1) {
        return undefined;
    }
    return repositorio.buscar(numero);
}

export function crearPedido(datos) {
    const errores = validar(datos);
    if (errores.length > 0) {
        return { errores };
    }

    const pedido = {
        nombre_cliente: datos.nombre_cliente.trim(),
        fecha: datos.fecha,
        total: datos.total
    };
    return { pedido: repositorio.crear(pedido) };
}
