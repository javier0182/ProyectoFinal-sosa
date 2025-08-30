import { useState } from "react";
import ItemCount from "./ItemCount.jsx"
import { useCarrito } from "../context/CarritoContext.jsx";
import { Link } from "react-router-dom";

const ItemDetail = ({ producto }) => {
  const { agregar } = useCarrito();
  const [agregado, setAgregado] = useState(false);
  const [cantElegida, setCantElegida] = useState(1);

  const onAdd = (cantidad) => {
    agregar(producto, cantidad);
    setCantElegida(cantidad);
    setAgregado(true);
  };

  return (
    <div className="row g-4">
      <div className="col-12 col-md-6">
        <img
          src={producto.imagen}
          alt={producto.nombre}
          className="img-fluid rounded"
          onError={(e) => (e.currentTarget.style.display = "none")}
        />
      </div>
      <div className="col-12 col-md-6">
        <h2>{producto.nombre}</h2>
        <p className="text-muted">{producto.descripcion}</p>
        <p className="fs-4">${producto.precio}</p>
        <p>Stock: {producto.stock}</p>

        {!agregado ? (
          <ItemCount stock={producto.stock} inicial={1} onAdd={onAdd} />
        ) : (
          <div className="d-flex gap-2">
            <Link to="/carrito" className="btn btn-primary">
              Ir al carrito ({cantElegida})
            </Link>
            <Link to="/" className="btn btn-outline-secondary">
              Seguir comprando
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default ItemDetail;
