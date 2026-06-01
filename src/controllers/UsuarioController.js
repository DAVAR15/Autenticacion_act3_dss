const UsuarioService = require('../services/UsuarioService');

class UsuarioController {
  async obtenerTodos(req, res, next) {
    try {
      const usuarios = await UsuarioService.obtenerTodos();
      res.json({ usuarios });
    } catch (error) {
      next(error);
    }
  }

  async obtenerPorId(req, res, next) {
    try {
      const usuario = await UsuarioService.obtenerPorId(req.params.id);
      res.json({ usuario });
    } catch (error) {
      next(error);
    }
  }

  async crear(req, res, next) {
    try {
      const usuario = await UsuarioService.crear(req.body);
      res.status(201).json({
        mensaje: 'Usuario creado correctamente.',
        usuario
      });
    } catch (error) {
      next(error);
    }
  }

  async actualizar(req, res, next) {
    try {
      const usuario = await UsuarioService.actualizar(req.params.id, req.body);
      res.json({
        mensaje: 'Usuario actualizado correctamente.',
        usuario
      });
    } catch (error) {
      next(error);
    }
  }

  async eliminar(req, res, next) {
    try {
      const resultado = await UsuarioService.eliminar(req.params.id);
      res.json(resultado);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new UsuarioController();
