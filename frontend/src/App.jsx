
import { useState, useEffect } from 'react';

import Navbar from './components/Navbar';
import LoginForm from './components/LoginForm';
import LibroForm from './components/LibroForm';
import LibroList from './components/LibroList';

import {
  getLibros,
  crearLibro,
  actualizarLibro,
  eliminarLibro
} from './services/api';

function App() {
  const [token, setToken] = useState('');
  const [usuario, setUsuario] = useState(null);
  const [libros, setLibros] = useState([]);
  const [libroEditando, setLibroEditando] = useState(null);
  const [error, setError] = useState('');

  // CARGAR LIBROS
  const cargarLibros = async (jwtToken) => {
    try {
      const data = await getLibros(jwtToken);

      if (data.ok) {
        setLibros(data.libros);
        setError('');
      } else {
        setError(data.mensaje || 'Error al cargar libros');
      }
    } catch (err) {
      setError('Error al conectar con el servidor');
    }
  };

  useEffect(() => {
    if (token) {
      cargarLibros(token);
    }
  }, [token]);

  // LOGIN
  const handleLoginSuccess = (data) => {
    setToken(data.token);
    setUsuario(data.usuario);
    setError('');
  };

  // CERRAR SESION
  const handleLogout = () => {
    setToken('');
    setUsuario(null);
    setLibros([]);
    setLibroEditando(null);
    setError('');
  };

  // REGISTRAR O ACTUALIZAR
  const handleGuardarLibro = async (datosLibro) => {
    try {
      setError('');

      let data;

      if (libroEditando) {
        data = await actualizarLibro(
          libroEditando.id,
          datosLibro,
          token
        );
      } else {
        data = await crearLibro(datosLibro, token);
      }

      if (data.ok) {
        setLibroEditando(null);
        await cargarLibros(token);
      } else {
        setError(data.mensaje || 'No se pudo guardar el libro');
      }
    } catch (err) {
      setError('Error al guardar el libro');
    }
  };

  // ELIMINAR
  const handleEliminarLibro = async (id) => {
    const confirmar = window.confirm(
      '¿Está seguro de eliminar este libro?'
    );

    if (!confirmar) return;

    try {
      const data = await eliminarLibro(id, token);

      if (data.ok) {
        await cargarLibros(token);
      } else {
        setError(data.mensaje || 'Error al eliminar');
      }
    } catch (err) {
      setError('No se pudo eliminar el libro');
    }
  };

  return (
    <div>
      <Navbar
        usuario={usuario}
        onLogout={handleLogout}
      />

      {!token ? (
        <LoginForm onLoginSuccess={handleLoginSuccess} />
      ) : (
        <main className="container">

          {error && (
            <div className="alerta-error">{error}</div>
          )}

          {usuario?.rol === 'lector' && (
            <div className="aviso-lector">
              MODO LECTURA: Solo puedes consultar el catálogo
              de libros.
            </div>
          )}

          {usuario?.rol === 'admin' && (
            <LibroForm
              onGuardar={handleGuardarLibro}
              libroEditando={libroEditando}
              onCancelarEdicion={() => setLibroEditando(null)}
            />
          )}

          <LibroList
            libros={libros}
            rol={usuario?.rol}
            onEditar={setLibroEditando}
            onEliminar={handleEliminarLibro}
          />

        </main>
      )}
    </div>
  );
}

export default App;
