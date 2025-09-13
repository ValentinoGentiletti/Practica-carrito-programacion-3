const Carrito = ({ carrito, eliminarDelCarrito, comprar }) => {
    const total = carrito.reduce((acc, item) => acc + item.precio, 0);

    return (
        <div className="card mt-4 mx-auto" style={{ maxWidth: "400px" }}>
            <div className="card-body">
                <h5 className="card-title text-center">Tu carrito</h5>

                {carrito.length === 0 ? (
                    <p className="text-center text-muted">No agregaste productos todavía.</p>
                ) : (
                    <ul className="list-group list-group-flush">
                        {carrito.map((item, index) => (
                            <li
                                key={index}
                                className="list-group-item d-flex justify-content-between align-items-center"
                            >
                                {item.nombre}
                                <div>
                                    <span className="me-3">${item.precio}</span>
                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => eliminarDelCarrito(item.nombre)}
                                    >
                                        X
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}

                {carrito.length > 0 && (
                    <>
                        <h6 className="text-center mt-3">Total: ${total}</h6>
                        <div className="d-flex justify-content-center mt-2">
                            <button className="btn btn-primary" onClick={comprar}>
                                Comprar
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};
export default Carrito;