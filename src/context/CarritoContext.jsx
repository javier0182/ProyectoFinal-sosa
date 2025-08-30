import { createContext, useContext, useMemo, useState } from "react";

const CarritoContext = createContext();
export const useCarrito = () => useContext(CarritoContext);

export const CarritoProvider = ({ children }) => {
  const [carrito, setCarrito] = useState([]); 

  const agregar = (item, cantidad) => {
    setCarrito((prev) => {
      const existe = prev.find((p) => p.id === item.id);
      if (existe) {
        const nueva = prev.map((p) =>
          p.id === item.id
            ? { ...p, cantidad: Math.min(p.cantidad + cantidad, p.stock) }
            : p
        );
        return nueva;
      }
      return [...prev, { ...item, cantidad }];
    });
  };

  const quitar = (id) => setCarrito((prev) => prev.filter((p) => p.id !== id));
  const vaciar = () => setCarrito([]);

  const totalUnidades = useMemo(
    () => carrito.reduce((acc, p) => acc + p.cantidad, 0),
    [carrito]
  );
  const totalPrecio = useMemo(
    () => carrito.reduce((acc, p) => acc + p.cantidad * p.precio, 0),
    [carrito]
  );

  return (
    <CarritoContext.Provider
      value={{ carrito, agregar, quitar, vaciar, totalUnidades, totalPrecio }}
    >
      {children}
    </CarritoContext.Provider>
  );
};
