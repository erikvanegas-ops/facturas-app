import { DatabaseSync } from "node:sqlite";

const bd = new DatabaseSync(new URL("../../../bd/facturas.db", import.meta.url));

export function listar() {
    return bd.prepare("SELECT id, nombre_cliente, fecha, total FROM pedidos ORDER BY id DESC").all();
}

export function buscar(id) {
    return bd.prepare("SELECT id, nombre_cliente, fecha, total FROM pedidos WHERE id = ?").get(id);
}

export function crear(pedido) {
    const resultado = bd.prepare(
        "INSERT INTO pedidos (nombre_cliente, fecha, total) VALUES (?, ?, ?)"
    ).run(pedido.nombre_cliente, pedido.fecha, pedido.total);

    return {
        id: Number(resultado.lastInsertRowid),
        ...pedido
    };
}
