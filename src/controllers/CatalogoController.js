class CatalogoController {
  constructor(service, nombreRespuesta) {
    this.service = service;
    this.nombreRespuesta = nombreRespuesta;
  }

  obtenerTodos = async (req, res, next) => {
    try {
      const registros = await this.service.obtenerTodos();
      res.json({ [this.nombreRespuesta]: registros });
    } catch (error) {
      next(error);
    }
  };

  obtenerPorId = async (req, res, next) => {
    try {
      const registro = await this.service.obtenerPorId(req.params.id);
      res.json({ [this.nombreRespuesta.slice(0, -1)]: registro });
    } catch (error) {
      next(error);
    }
  };

  crear = async (req, res, next) => {
    try {
      const registro = await this.service.crear(req.body);
      res.status(201).json({
        mensaje: 'Registro creado correctamente.',
        [this.nombreRespuesta.slice(0, -1)]: registro
      });
    } catch (error) {
      next(error);
    }
  };

  actualizar = async (req, res, next) => {
    try {
      const registro = await this.service.actualizar(req.params.id, req.body);
      res.json({
        mensaje: 'Registro actualizado correctamente.',
        [this.nombreRespuesta.slice(0, -1)]: registro
      });
    } catch (error) {
      next(error);
    }
  };

  eliminar = async (req, res, next) => {
    try {
      const resultado = await this.service.eliminar(req.params.id);
      res.json(resultado);
    } catch (error) {
      next(error);
    }
  };
}

module.exports = CatalogoController;
