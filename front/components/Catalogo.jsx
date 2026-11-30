"use client";

import { useEffect, useMemo, useState } from "react";
import { crearPedido, listarProductos } from "../lib/api";
import Carrito from "./Carrito";
import Filtros from "./Filtros";
import TarjetaProducto from "./TarjetaProducto";

export default function Catalogo() {
    const [productos, setProductos] = useState([]);
    const [carrito, setCarrito] = useState([]);
    const [busqueda, setBusqueda] = useState("");
    const [disponibilidad, setDisponibilidad] = useState("todos");
    const [nombreCliente, setNombreCliente] = useState("");
    const [mensaje, setMensaje] = useState("");
    const [cargando, setCargando] = useState(true);
    const [enviando, setEnviando] = useState(false);

    useEffect(() => {
        listarProductos()
            .then(setProductos)
            .catch((error) => setMensaje(error.message))
            .finally(() => setCargando(false));
    }, []);

    const productosFiltrados = useMemo(() => {
        const termino = busqueda.trim().toLocaleLowerCase();
        return productos.filter((producto) => {
            const coincideTexto = `${producto.nombre} ${producto.codigo}`.toLocaleLowerCase().includes(termino);
            const coincideStock = disponibilidad === "todos"
                || (disponibilidad === "disponibles" && producto.stock > 0)
                || (disponibilidad === "agotados" && producto.stock === 0);
            return coincideTexto && coincideStock;
        });
    }, [productos, busqueda, disponibilidad]);

    const total = carrito.reduce((suma, producto) => suma + producto.valorunitario * producto.cantidad, 0);

    function agregarAlCarrito(producto) {
        setCarrito((actual) => {
            const existente = actual.find((item) => item.codigo === producto.codigo);
            if (existente) {
                return actual.map((item) => item.codigo === producto.codigo
                    ? { ...item, cantidad: Math.min(item.cantidad + 1, producto.stock) }
                    : item);
            }
            return [...actual, { ...producto, cantidad: 1 }];
        });
    }

    function cambiarCantidad(codigo, cantidad) {
        setCarrito((actual) => actual.map((producto) => producto.codigo === codigo
            ? { ...producto, cantidad: Math.max(1, Math.min(cantidad || 1, producto.stock)) }
            : producto));
    }

    async function confirmarPedido() {
        setEnviando(true);
        setMensaje("");
        try {
            await crearPedido({
                nombre_cliente: nombreCliente.trim(),
                fecha: new Date().toISOString(),
                total
            });
            setCarrito([]);
            setNombreCliente("");
            setMensaje("Pedido confirmado correctamente.");
        } catch (error) {
            setMensaje(error.message);
        } finally {
            setEnviando(false);
        }
    }

    return (
        <main className="container py-4">
            <h1 className="display-6 fw-bold mb-4">Catálogo</h1>
            {mensaje && <p className="alert alert-info" role="status">{mensaje}</p>}
            <Filtros
                busqueda={busqueda}
                onBusqueda={setBusqueda}
                disponibilidad={disponibilidad}
                onDisponibilidad={setDisponibilidad}
            />
            <div className="catalogo">
                {cargando ? (
                    <p className="text-secondary">Cargando productos...</p>
                ) : (
                    <section className="tarjetas" aria-label="Productos">
                        {productosFiltrados.map((producto) => (
                            <TarjetaProducto key={producto.codigo} producto={producto} onAgregar={agregarAlCarrito} />
                        ))}
                        {!productosFiltrados.length && <p className="alert alert-light border">No hay productos que coincidan con los filtros.</p>}
                    </section>
                )}
                <Carrito
                    productos={carrito}
                    nombreCliente={nombreCliente}
                    onNombreCliente={setNombreCliente}
                    onCantidad={cambiarCantidad}
                    onEliminar={(codigo) => setCarrito((actual) => actual.filter((item) => item.codigo !== codigo))}
                    onConfirmar={confirmarPedido}
                    total={total}
                    enviando={enviando}
                />
            </div>
        </main>
    );
}
