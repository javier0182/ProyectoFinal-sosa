import { Link, NavLink } from "react-router-dom";
import CartWidget from "./CartWidget";

const NavBar = () => {
  return (
    <header className="border-bottom">
      <nav className="navbar navbar-expand-lg bg-light">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/">Plantastic</Link>

          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navPlantastic">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div id="navPlantastic" className="collapse navbar-collapse">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <NavLink className="nav-link" to="/">Catálogo</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/categoria/interior">Interior</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/categoria/exterior">Exterior</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/categoria/suculentas">Suculentas</NavLink>
              </li>
            </ul>

            <Link to="/carrito" className="btn btn-outline-success d-flex align-items-center gap-2">
              <CartWidget />
              <span>Carrito</span>
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
};
export default NavBar;
