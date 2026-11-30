import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import Encabezado from "../components/Encabezado";

export const metadata = {
    title: "Facturas",
    description: "Catálogo y pedidos"
};

export default function RootLayout({ children }) {
    return (
        <html lang="es">
            <body className="min-vh-100">
                <Encabezado />
                {children}
            </body>
        </html>
    );
}
