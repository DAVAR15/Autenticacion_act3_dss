const FuncionarioService = require('../services/FuncionarioService');

class FuncionarioController {
  async obtenerTodos(req, res, next) {
    try {
      const funcionarios = await FuncionarioService.obtenerTodos();
      res.json({ funcionarios });
    } catch (error) {
      next(error);
    }
  }

  async obtenerPorId(req, res, next) {
    try {
      const funcionario = await FuncionarioService.obtenerPorId(req.params.id);
      res.json({ funcionario });
    } catch (error) {
      next(error);
    }
  }

  async crear(req, res, next) {
    try {
      const funcionario = await FuncionarioService.crear(req.body);
      res.status(201).json({
        mensaje: 'Funcionario creado correctamente.',
        funcionario
      });
    } catch (error) {
      next(error);
    }
  }

  async actualizar(req, res, next) {
    try {
      const funcionario = await FuncionarioService.actualizar(req.params.id, req.body);
      res.json({
        mensaje: 'Funcionario actualizado correctamente.',
        funcionario
      });
    } catch (error) {
      next(error);
    }
  }

  async eliminar(req, res, next) {
    try {
      const resultado = await FuncionarioService.eliminar(req.params.id);
      res.json(resultado);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new FuncionarioController();
