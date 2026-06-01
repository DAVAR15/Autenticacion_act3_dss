function roleMiddleware(...rolesPermitidos) {
  return (req, res, next) => {
    if (!req.usuario) {
      return res.status(401).json({ mensaje: 'Usuario no autenticado.' });
    }

    const rolUsuario = String(req.usuario.rol || '').toLowerCase();

    if (!rolesPermitidos.includes(rolUsuario)) {
      return res.status(403).json({ mensaje: 'No tiene permisos para realizar esta accion.' });
    }

    return next();
  };
}

module.exports = roleMiddleware;
