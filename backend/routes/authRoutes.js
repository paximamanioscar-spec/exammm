
const express = require('express');
const jwt = require('jsonwebtoken');

const { leerDB } = require('../utils/dbJson');
const { JWT_SECRET } = require('../middlewares/authMiddleware');

const router = express.Router();

// INICIAR SESION
router.post('/login', (req, res) => {
  const { correo, password } = req.body;

  if (!correo || !password) {
    return res.status(400).json({
      ok: false,
      mensaje: 'Ingrese correo y contraseña'
    });
  }

  const db = leerDB();

  const usuario = db.usuarios.find(
    (u) => u.correo === correo && u.password === password
  );

  if (!usuario) {
    return res.status(401).json({
      ok: false,
      mensaje: 'Correo o contraseña incorrectos'
    });
  }

  const token = jwt.sign(
    {
      id: usuario.id,
      nombre: usuario.nombre,
      correo: usuario.correo,
      rol: usuario.rol
    },
    JWT_SECRET,
    { expiresIn: '2h' }
  );

  res.json({
    ok: true,
    mensaje: 'Inicio de sesión exitoso',
    token,
    usuario: {
      id: usuario.id,
      nombre: usuario.nombre,
      correo: usuario.correo,
      rol: usuario.rol
    }
  });
});

module.exports = router;
