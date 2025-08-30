import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar.jsx";
import ItemListContainer from "./components/ItemListContainer.jsx";
import ItemDetailContainer from "./components/ItemDetailContainer.jsx";
import Cart from "./components/Cart.jsx";
import CheckoutForm from "./components/CheckoutForm.jsx";
import NotFound from "./pages/NotFound.jsx";

const App = () => {
  return (
    <>
      <NavBar />
      <main className="container my-4">
        <Routes>
          <Route path="/" element={<ItemListContainer saludo="Bienvenido a nuestra tienda" />} />
          <Route path="/categoria/:categoriaId" element={<ItemListContainer saludo="Filtrado por categoría" />} />
          <Route path="/item/:id" element={<ItemDetailContainer />} />
          <Route path="/carrito" element={<Cart />} />
          <Route path="/checkout" element={<CheckoutForm />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="text-center py-4">© 2025 Plantastic — All rights reserved</footer>
    </>
  );
};

export default App;
