import { useState } from "react";
import ListaProductos from "./components/ListaProductos";
import Carrito from "./components/Carrito";
import productos from "./data/productos";

const App = () => {
    const [carrito, setCarrito] = useState([]);
    const agregarAlCarrito = (producto) => {
        if (!producto.disponible) {
            alert("producto no disponible");
            return;
        }
        if (carrito.some((p) => p.nombre === producto.nombre)) {
            alert("Este producto ya está en el carrito");
            return;
        }
        setCarrito([...carrito, producto]);
    };

    const eliminarDelCarrito = (nombre) => {
        setCarrito(carrito.filter((p) => p.nombre !== nombre));
    };

    const comprar = () => {
        if (carrito.length === 0) {
            alert("El carrito está vacio");
            return;
        }
        alert("Compra exitosa");
        setCarrito([]);
    };
    return (
        <div className="container mt-4">
            <h1 className="text-center mb-4">Verdu Virtual: </h1>
            <ListaProductos productos={productos} agregarAlCarrito={agregarAlCarrito} />
            <Carrito
                carrito={carrito}
                eliminarDelCarrito={eliminarDelCarrito}
                comprar={comprar}
            />
        </div>
    );
}; export default App;
