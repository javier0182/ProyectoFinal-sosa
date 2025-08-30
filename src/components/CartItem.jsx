import { useCarrito } from "../context/CarritoContext";

const CartItem = ({ item }) => {
  const { quitar } = useCarrito();
  return (
    <li className="list-group-item d-flex align-items-center gap-3">
      <img
        src={item.imagen}
        alt={item.nombre}
        width="64"
        height="64"
        style={{ objectFit: "cover" }}
        onError={(e) => (e.currentTarget.style.display = "none")}
      />
      <div className="flex-grow-1">
        <div className="fw-semibold">{item.nombre}</div>
        <small className="text-muted">
          {item.cantidad} x ${item.precio} = ${item.cantidad * item.precio}
        </small>
      </div>
      <button className="btn btn-sm btn-outline-danger" onClick={() => quitar(item.id)}>
        Quitar
      </button>
    </li>
  );
};

export default CartItem;
