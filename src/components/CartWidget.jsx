import { useCarrito } from "../context/CarritoContext";

const CartWidget = () => {
  const { totalUnidades } = useCarrito();
  return (
    <div className="position-relative">
      <img
        src="https://cdn-icons-png.flaticon.com/512/263/263142.png"
        alt="carrito"
        width="24"
        height="24"
      />
      {totalUnidades > 0 && (
        <span className="badge text-bg-danger position-absolute translate-middle rounded-pill"
              style={{ top: "-6px", right: "-10px" }}>
          {totalUnidades}
        </span>
      )}
    </div>
  );
};
export default CartWidget;
