import Producto  from "./Producto";

const ListaProductos = ({ productos, agregarAlCarrito }) => {
    return (
        <div className="row">
            {productos.map((prod, index) => (
                <div className="col-sm-6 col-md-4 col-lg-3 mb-3"key={index}>
                    <Producto producto={prod} agregarAlCarrito={agregarAlCarrito} />
                </div>
            ))}
        </div>
    );
};
export default ListaProductos;
