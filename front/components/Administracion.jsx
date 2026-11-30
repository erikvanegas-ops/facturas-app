"use client";

import { useEffect, useState } from "react";
import { crearProducto, eliminarProducto, listarProductos } from "../lib/api";

const formularioInicial = {
    codigo: "",
    nombre: "",
    stock: "",
    valorunitario: ""
};

export default function Administracion() {
    const [productos, setProductos] = useState([]);
    const [formulario, setFormulario] = useState(formularioInicial);
    const [mensaje, setMensaje] = useState("");
    const [cargando, setCargando] = useState(true);

    async function cargarProductos() {
        setCargando(true);
        try {
            setProductos(await listarProductos());
            return true;
        } catch (error) {
            setMensaje(error.message);
            return false;
        } finally {
            setCargando(false);
        }
    }

    useEffect(() => {
        cargarProductos();
    }, []);

    function cambiarCampo(evento) {
        const { name, value } = evento.target;
        setFormulario((actual) => ({ ...actual, [name]: value }));
    }

    async function guardar(evento) {
        evento.preventDefault();
        setMensaje("");
        try {
            await crearProducto({
                ...formulario,
                stock: Number(formulario.stock),
                valorunitario: Number(formulario.valorunitario)
            });
            setFormulario(formularioInicial);
            if (await cargarProductos()) {
                setMensaje("Producto creado.");
            }
        } catch (error) {
            setMensaje(error.message);
        }
    }

    async function borrar(codigo) {
        setMensaje("");
        try {
            await eliminarProducto(codigo);
            setProductos((actuales) => actuales.filter((producto) => producto.codigo !== codigo));
            setMensaje(`Producto ${codigo} eliminado.`);
        } catch (error) {
            setMensaje(error.message);
        }
    }

    return (
        <main className="container py-4">
            <h1 className="display-6 fw-bold mb-4">Administración de productos</h1>
            {mensaje && <p className="alert alert-info" role="status">{mensaje}</p>}
            <section className="card border-0 shadow-sm mb-4">
                <div className="card-body">
                    <h2 className="h4 mb-3">Crear producto</h2>
                    <form className="row g-3 align-items-end" onSubmit={guardar}>
                        <div className="col-12 col-md-3">
                            <label className="form-label" htmlFor="codigo">Código</label>
                            <input className="form-control" id="codigo" name="codigo" value={formulario.codigo} onChange={cambiarCampo} maxLength="10" required />
                        </div>
                        <div className="col-12 col-md-4">
                            <label className="form-label" htmlFor="nombre">Nombre</label>
                            <input className="form-control" id="nombre" name="nombre" value={formulario.nombre} onChange={cambiarCampo} required />
                        </div>
                        <div className="col-6 col-md-2">
                            <label className="form-label" htmlFor="stock">Stock</label>
                            <input className="form-control" id="stock" name="stock" type="number" min="0" step="1" value={formulario.stock} onChange={cambiarCampo} required />
                        </div>
                        <div className="col-6 col-md-3">
                            <label className="form-label" htmlFor="valorunitario">Valor unitario</label>
                            <input className="form-control" id="valorunitario" name="valorunitario" type="number" min="0.01" step="0.01" value={formulario.valorunitario} onChange={cambiarCampo} required />
                        </div>
                        <div className="col-12">
                            <button className="btn btn-success" type="submit">Crear producto</button>
                        </div>
                    </form>
                </div>
            </section>
            <section className="card border-0 shadow-sm">
                <div className="card-body">
                    <h2 className="h4 mb-3">Productos existentes</h2>
                    {cargando ? <p className="text-secondary">Cargando productos...</p> : (
                        <div className="table-responsive">
                            <table className="table table-striped table-hover align-middle mb-0">
                                <thead className="table-light">
                                    <tr><th scope="col">Código</th><th scope="col">Nombre</th><th scope="col">Stock</th><th scope="col">Acciones</th></tr>
                                </thead>
                                <tbody>
                                    {productos.map((producto) => (
                                        <tr key={producto.codigo}>
                                            <td>{producto.codigo}</td>
                                            <td>{producto.nombre}</td>
                                            <td>{producto.stock}</td>
                                            <td><button className="btn btn-outline-danger btn-sm" type="button" onClick={() => borrar(producto.codigo)}>Borrar</button></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </section>
        </main>
    );
}
