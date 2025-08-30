import { Link } from "react-router-dom";
import { useCarrito } from "../context/CarritoContext.jsx";
import CartItem from "./CartItem.jsx";

const Cart = () => {
  const { carrito, totalPrecio, vaciar } = useCarrito();

  if (carrito.length === 0) {
    return (
      <div className="text-center py-5">
        <h3>Tu carrito está vacío</h3>
        <Link to="/" className="btn btn-success mt-3">Ir al catálogo</Link>
      </div>
    );
  }

  return (
    <div className="row g-4">
      <div className="col-12 col-lg-8">
        <ul className="list-group">
          {carrito.map((p) => (
            <CartItem key={p.id} item={p} />
          ))}
        </ul>
      </div>
      <div className="col-12 col-lg-4">
        <div className="card p-3">
          <h4>Total: ${totalPrecio}</h4>
          <div className="d-flex gap-2 mt-3">
            <button className="btn btn-outline-danger" onClick={vaciar}>Vaciar carrito</button>
            <Link className="btn btn-primary" to="/checkout">Ir al checkout</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
