const { validarCatalogo } = require('../utils/validacionesCatalogo');

class CatalogoService {
  constructor(dao, nombreEntidad) {
    this.dao = dao;
    this.nombreEntidad = nombreEntidad;
  }

  async obtenerTodos() {
    return this.dao.obtenerTodos();
  }

  async obtenerPorId(id) {
    const registro = await this.dao.obtenerPorId(id);
    if (!registro) {
      const error = new Error(`${this.nombreEntidad} no encontrado.`);
      error.status = 404;
      throw error;
    }
    return registro;
  }

  async crear(datos) {
    const errores = validarCatalogo(datos);
    if (errores.length > 0) {
      const error = new Error(`Datos de ${this.nombreEntidad} invalidos.`);
      error.status = 400;
      error.detalles = errores;
      throw error;
    }

    const nombre = datos.nombre.trim();
    const existente = await this.dao.obtenerPorNombre(nombre);
    if (existente) {
      const error = new Error(`Ya existe un registro con el nombre ${nombre}.`);
      error.status = 409;
      throw error;
    }

    return this.dao.crear({
      nombre,
      descripcion: datos.descripcion ? datos.descripcion.trim() : null,
      activo: datos.activo ?? true
    });
  }

  async actualizar(id, datos) {
    const actual = await this.dao.obtenerPorId(id);
    if (!actual) {
      const error = new Error(`${this.nombreEntidad} no encontrado.`);
      error.status = 404;
      throw error;
    }

    const errores = validarCatalogo(datos, true);
    if (errores.length > 0) {
      const error = new Error(`Datos de ${this.nombreEntidad} invalidos.`);
      error.status = 400;
      error.detalles = errores;
      throw error;
    }

    const datosActualizados = { ...datos };
    if (datosActualizados.nombre) {
      datosActualizados.nombre = datosActualizados.nombre.trim();
      const existente = await this.dao.obtenerPorNombre(datosActualizados.nombre);
      if (existente && existente.id !== Number(id)) {
        const error = new Error(`Ya existe un registro con el nombre ${datosActualizados.nombre}.`);
        error.status = 409;
        throw error;
      }
    }

    if (datosActualizados.descripcion) {
      datosActualizados.descripcion = datosActualizados.descripcion.trim();
    }

    return this.dao.actualizar(id, datosActualizados);
  }

  async eliminar(id) {
    const actual = await this.dao.obtenerPorId(id);
    if (!actual) {
      const error = new Error(`${this.nombreEntidad} no encontrado.`);
      error.status = 404;
      throw error;
    }

    await this.dao.eliminar(id);
    return { mensaje: `${this.nombreEntidad} eliminado correctamente.` };
  }
}

module.exports = CatalogoService;
