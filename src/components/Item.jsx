import { Link } from "react-router-dom";

const Item = ({ producto }) => {
  return (
    <div className="card h-100">
      <img
        src={producto.imagen || "" }
        alt={producto.nombre}
        className="card-img-top"
        style={{ objectFit: "cover", height: 180 }}
        onError={(e) => (e.currentTarget.style.display = "none")}
      />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{producto.nombre}</h5>
        <p className="text-muted mb-2">${producto.precio}</p>
        <Link to={`/item/${producto.id}`} className="btn btn-success mt-auto">
          Ver detalle
        </Link>
      </div>
    </div>
  );
};
export default Item;
