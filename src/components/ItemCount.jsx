import { useState } from "react";

const ItemCount = ({ stock = 0, inicial = 1, onAdd }) => {
  const [cantidad, setCantidad] = useState(inicial);

  const sumar = () => setCantidad((c) => (c < stock ? c + 1 : c));
  const restar = () => setCantidad((c) => (c > 1 ? c - 1 : 1));
  const agregar = () => {
    if (stock === 0) return;
    onAdd(cantidad);
  };

  return (
    <div className="d-flex flex-column gap-2">
      <div className="btn-group" role="group">
        <button className="btn btn-outline-secondary" onClick={restar}>-</button>
        <button className="btn btn-light" disabled>
          {cantidad}
        </button>
        <button className="btn btn-outline-secondary" onClick={sumar}>+</button>
      </div>
      <button
        className="btn btn-success"
        onClick={agregar}
        disabled={stock === 0}
        title={stock === 0 ? "Sin stock" : "Agregar al carrito"}
      >
        Agregar al carrito
      </button>
      {stock === 0 && <small className="text-danger">Producto sin stock</small>}
    </div>
  );
};

export default ItemCount;
