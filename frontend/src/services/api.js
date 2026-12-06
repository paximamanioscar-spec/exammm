
const API_URL = 'http://localhost:3000/api';

// FUNCION PARA ENVIAR PETICIONES
async function peticion(url, opciones = {}) {
  const respuesta = await fetch(`${API_URL}${url}`, {
    ...opciones,
    headers: {
      'Content-Type': 'application/json',
      ...opciones.headers
    }
  });

  const data = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(data.mensaje || 'Error en la petición');
  }

  return data;
}

// INICIAR SESION
export const loginRequest = (correo, password) => {
  return peticion('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ correo, password })
  });
};

// OBTENER LIBROS
export const getLibros = (token) => {
  return peticion('/libros', {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
};

// CREAR LIBRO
export const crearLibro = (libro, token) => {
  return peticion('/libros', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(libro)
  });
};

// ACTUALIZAR LIBRO
export const actualizarLibro = (id, libro, token) => {
  return peticion(`/libros/${id}`, {
    method: 'PUT',
    headers: {
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(libro)
  });
};

// ELIMINAR LIBRO
export const eliminarLibro = (id, token) => {
  return peticion(`/libros/${id}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
};
