const Loader = ({ texto = "Cargando..." }) => (
  <div className="d-flex justify-content-center align-items-center py-5">
    <div className="spinner-border me-3" role="status"></div>
    <span>{texto}</span>
  </div>
);
export default Loader;
