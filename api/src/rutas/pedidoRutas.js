import { Router } from "express";
import * as servicio from "../servicios/pedidoServicio.js";

const rutas = Router();

rutas.get("/", (req, res) => {
    res.json(servicio.listarPedidos());
});

rutas.get("/:id", (req, res) => {
    const pedido = servicio.obtenerPedido(req.params.id);
    if (!pedido) {
        return res.status(404).json({ error: "Pedido no encontrado" });
    }
    res.json(pedido);
});

rutas.post("/", (req, res) => {
    const resultado = servicio.crearPedido(req.body ?? {});
    if (resultado.errores) {
        return res.status(400).json({ errores: resultado.errores });
    }
    res.status(201).json(resultado.pedido);
});

export default rutas;
