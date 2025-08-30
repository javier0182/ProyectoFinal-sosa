import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="text-center py-5">
    <h2>Ups… esta hoja no existe 🌱</h2>
    <p>Revisá la URL o volvé al inicio.</p>
    <Link to="/" className="btn btn-success mt-3">Ir al catálogo</Link>
  </div>
);
export default NotFound;
