import Item from "./Item.jsx";

const ItemList = ({ productos, agregarAlCarrito }) => {
  return (
    <div className="productos-lista">
      {productos.map((producto) => (
        <Item key={producto.id} producto={producto} agregarAlCarrito={agregarAlCarrito} />
      ))}
    </div>
  );
};

export default ItemList;
