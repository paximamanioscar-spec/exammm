
import LibroItem from './LibroItem';

function LibroList({ libros, rol, onEditar, onEliminar }) {
  return (
    <div className="card">
      <h3>
        Catálogo de Libros ({libros.length})
      </h3>

      <table className="tabla-libros">
        <thead>
          <tr>
            <th>ID</th>
            <th>Título</th>
            <th>Autor</th>
            <th>Categoría</th>
            <th>Estado</th>

            {rol === 'admin' && <th>Acciones</th>}
          </tr>
        </thead>

        <tbody>
          {libros.length > 0 ? (
            libros.map((libro) => (
              <LibroItem
                key={libro.id}
                libro={libro}
                rol={rol}
                onEditar={onEditar}
                onEliminar={onEliminar}
              />
            ))
          ) : (
            <tr>
              <td colSpan={rol === 'admin' ? 6 : 5}>
                No existen libros registrados.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default LibroList;
