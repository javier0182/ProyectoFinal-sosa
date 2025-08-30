import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Loader from "./Loader.jsx";
import ItemDetail from "./ItemDetail.jsx";

import { doc, getDoc } from "firebase/firestore";
import { db } from "../servicios/firebase.js";
import productosLocal from "../data/productosLocal.js";

const ItemDetailContainer = () => {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const buscar = async () => {
      setCargando(true);
      try {
        const ref = doc(db, "productos", id);
        const snap = await getDoc(ref);
        if (snap.exists()) {
          setProducto({ id: snap.id, ...snap.data() });
        } else {
          const local = productosLocal.find((p) => p.id === id);
          setProducto(local || null);
        }
      } catch (e) {
        const local = productosLocal.find((p) => p.id === id);
        setProducto(local || null);
      } finally {
        setCargando(false);
      }
    };
    buscar();
  }, [id]);

  if (cargando) return <Loader texto="Cargando detalle..." />;
  if (!producto) return <p>No se encontró el producto.</p>;

  return <ItemDetail producto={producto} />;
};

export default ItemDetailContainer;
