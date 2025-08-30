import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Loader from "./Loader.jsx";
import ItemList from "./ItemList.jsx";

import { getProductos } from "../data/productosLocal.js";

const ItemListContainer = ({ saludo, agregarAlCarrito }) => {
  const { categoriaId } = useParams();
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const buscar = async () => {
      setCargando(true);
      const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

      const data = await Promise.all([getProductos(), delay(3000)]).then(([d]) => d);
      const filtrados = categoriaId ? data.filter(p => p.categoria === categoriaId) : data;
      setProductos(filtrados);
      setCargando(false);
    };

    buscar();
  }, [categoriaId]);

  if (cargando) return <Loader texto="Cargando plantas..." />;
  if (productos.length === 0) return <p>No hay productos para mostrar.</p>;

  return (
    <>
      <h1 className="mb-4">{saludo}</h1>
      <ItemList productos={productos} agregarAlCarrito={agregarAlCarrito} />
    </>
  );
};

export default ItemListContainer;
