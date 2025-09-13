const Producto = ({ producto, agregarAlCarrito }) => {
    return (
        <div className="card h-100 text-center">
            <div className="card-body d-flex flex-column justify-content-between">
                <h5 className="card-title">{producto.nombre}</h5>
                <p className="card-text">Precio: ${producto.precio}</p>
                <button
                    className="btn btn-success mt-auto"
                    onClick={() => agregarAlCarrito(producto)}
                    disabled={!producto.disponible}
                >
                    {producto.disponible ? "Agregar": "No disponible"}
                </button>
            </div>
        </div>
    );
};
export default Producto;
