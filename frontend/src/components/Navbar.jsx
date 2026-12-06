
function Navbar({ usuario, onLogout }) {
  return (
    <header className="navbar">
      <h1>
        ESTUDIANTE: OSCAR PAXI MAMANI - R.U.: 200088161
      </h1>

      {usuario && (
        <div className="navbar-user">
          <span>{usuario.nombre}</span>

          <span className={`badge-rol ${
            usuario.rol === 'admin' ? 'badge-admin' : 'badge-lector'
          }`}>
            {usuario.rol}
          </span>

          <button
            className="btn btn-secondary"
            onClick={onLogout}
          >
            Cerrar Sesión
          </button>
        </div>
      )}
    </header>
  );
}

export default Navbar;
