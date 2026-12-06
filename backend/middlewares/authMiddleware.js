
const jwt = require('jsonwebtoken');

const JWT_SECRET = 'clave_secreta_biblioteca_2026';

// Verificar que el usuario tenga un token válido
function verificarToken(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      ok: false,
      mensaje: 'Token no proporcionado'
    });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);

    req.usuario = decoded;

    next();
  } catch (error) {
    return res.status(401).json({
      ok: false,
      mensaje: 'Token inválido o expirado'
    });
  }
}

// Permitir acceso solamente al administrador
function soloAdmin(req, res, next) {
  if (!req.usuario || req.usuario.rol !== 'admin') {
    return res.status(403).json({
      ok: false,
      mensaje: 'Acceso denegado. Solo administradores.'
    });
  }

  next();
}

module.exports = {
  verificarToken,
  soloAdmin,
  JWT_SECRET
};
