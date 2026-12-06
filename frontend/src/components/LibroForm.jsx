
import { useState, useEffect } from 'react';

function LibroForm({ onGuardar, libroEditando, onCancelarEdicion }) {
  const [titulo, setTitulo] = useState('');
  const [autor, setAutor] = useState('');
  const [categoria, setCategoria] = useState('');
  const [disponible, setDisponible] = useState(true);

  useEffect(() => {
    if (libroEditando) {
      setTitulo(libroEditando.titulo);
      setAutor(libroEditando.autor);
      setCategoria(libroEditando.categoria);
      setDisponible(libroEditando.disponible);
    } else {
      limpiarFormulario();
    }
  }, [libroEditando]);

  const limpiarFormulario = () => {
    setTitulo('');
    setAutor('');
    setCategoria('');
    setDisponible(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onGuardar({
      titulo: titulo.trim(),
      autor: autor.trim(),
      categoria: categoria.trim(),
      disponible
    });
  };

  const cancelar = () => {
    limpiarFormulario();
    onCancelarEdicion();
  };

  return (
    <div className="card">
      <h3>
        {libroEditando ? 'Editar Libro' : 'Registrar Nuevo Libro'}
      </h3>

      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label>Título:</label>
            <input
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Autor:</label>
            <input
              value={autor}
              onChange={(e) => setAutor(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Categoría:</label>
            <input
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
              required
            />
          </div>
        </div>

        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={disponible}
            onChange={(e) => setDisponible(e.target.checked)}
          />
          Disponible para préstamo
        </label>

        <div style={{ display: 'flex', gap: '8px' }}>
          <button type="submit" className="btn btn-primary">
            {libroEditando ? 'Actualizar Libro' : 'Guardar Libro'}
          </button>

          {libroEditando && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={cancelar}
            >
              Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default LibroForm;
