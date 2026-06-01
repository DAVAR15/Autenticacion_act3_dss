const InventarioService = require('../services/InventarioService');

class InventarioController {
  async obtenerTodos(req, res, next) {
    try {
      const inventarios = await InventarioService.obtenerTodos();
      res.json({ inventarios });
    } catch (error) {
      next(error);
    }
  }

  async obtenerPorId(req, res, next) {
    try {
      const inventario = await InventarioService.obtenerPorId(req.params.id);
      res.json({ inventario });
    } catch (error) {
      next(error);
    }
  }

  async crear(req, res, next) {
    try {
      const inventario = await InventarioService.crear(req.body);
      res.status(201).json({
        mensaje: 'Inventario creado correctamente.',
        inventario
      });
    } catch (error) {
      next(error);
    }
  }

  async actualizar(req, res, next) {
    try {
      const inventario = await InventarioService.actualizar(req.params.id, req.body);
      res.json({
        mensaje: 'Inventario actualizado correctamente.',
        inventario
      });
    } catch (error) {
      next(error);
    }
  }

  async eliminar(req, res, next) {
    try {
      const resultado = await InventarioService.eliminar(req.params.id);
      res.json(resultado);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new InventarioController();
