import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../servicios/firebase.js";
import { useCarrito } from "../context/CarritoContext.jsx";

const CheckoutForm = () => {
  const { carrito, totalPrecio, vaciar } = useCarrito();
  const [datos, setDatos] = useState({ nombre: "", email: "", telefono: "" });
  const [subiendo, setSubiendo] = useState(false);
  const [ordenId, setOrdenId] = useState("");

  const manejarCambio = (e) => {
    setDatos((d) => ({ ...d, [e.target.name]: e.target.value }));
  };

  const confirmarCompra = async (e) => {
    e.preventDefault();
    if (carrito.length === 0) return;
    setSubiendo(true);

    try {
      const orden = {
        comprador: datos,
        items: carrito.map(({ id, nombre, precio, cantidad }) => ({
          id, nombre, precio, cantidad
        })),
        total: totalPrecio,
        fecha: serverTimestamp(),
      };
      const ref = await addDoc(collection(db, "ordenes"), orden);
      setOrdenId(ref.id);
      vaciar();
    } catch (err) {
      alert("Ocurrió un error al generar la orden.");
    } finally {
      setSubiendo(false);
    }
  };

  if (ordenId) {
    return (
      <div className="text-center py-5">
        <h3>¡Gracias por tu compra! 🎉</h3>
        <p>Tu ID de orden es:</p>
        <code className="fs-5">{ordenId}</code>
      </div>
    );
  }

  if (carrito.length === 0) {
    return <p>Tu carrito está vacío. Agregá productos antes de continuar.</p>;
  }

  return (
    <form className="row g-3" onSubmit={confirmarCompra}>
      <h3>Checkout</h3>
      <div className="col-md-6">
        <label className="form-label">Nombre</label>
        <input
          className="form-control"
          name="nombre"
          required
          value={datos.nombre}
          onChange={manejarCambio}
        />
      </div>
      <div className="col-md-6">
        <label className="form-label">Email</label>
        <input
          type="email"
          className="form-control"
          name="email"
          required
          value={datos.email}
          onChange={manejarCambio}
        />
      </div>
      <div className="col-md-6">
        <label className="form-label">Teléfono</label>
        <input
          className="form-control"
          name="telefono"
          required
          value={datos.telefono}
          onChange={manejarCambio}
        />
      </div>
      <div className="col-12">
        <button className="btn btn-primary" type="submit" disabled={subiendo}>
          {subiendo ? "Generando orden..." : "Confirmar compra"}
        </button>
      </div>
    </form>
  );
};

export default CheckoutForm;
