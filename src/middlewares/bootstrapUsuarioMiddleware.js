const jwt = require('jsonwebtoken');
const UsuarioService = require('../services/UsuarioService');

async function permitirPrimerUsuarioOAdministrador(req, res, next) {
  try {
    const existenUsuarios = await UsuarioService.existenUsuarios();

    if (!existenUsuarios) {
      return next();
    }

    const authorization = req.headers.authorization;
    if (!authorization || !authorization.startsWith('Bearer ')) {
      return res.status(401).json({ mensaje: 'Token no proporcionado.' });
    }

    const token = authorization.split(' ')[1];
    req.usuario = jwt.verify(token, process.env.JWT_SECRET);

    if (String(req.usuario.rol || '').toLowerCase() !== 'administrador') {
      return res.status(403).json({ mensaje: 'No tiene permisos para crear usuarios.' });
    }

    return next();
  } catch (error) {
    return res.status(401).json({ mensaje: 'Token invalido o expirado.' });
  }
}

module.exports = permitirPrimerUsuarioOAdministrador;
