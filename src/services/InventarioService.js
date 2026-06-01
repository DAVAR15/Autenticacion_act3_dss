const InventarioDAO = require('../dao/InventarioDAO');
const FuncionarioDAO = require('../dao/FuncionarioDAO');
const { validarInventario } = require('../utils/validacionesInventario');

class InventarioService {
  async obtenerTodos() {
    return InventarioDAO.obtenerTodos();
  }

  async obtenerPorId(id) {
    const inventario = await InventarioDAO.obtenerPorId(id);
    if (!inventario) {
      const error = new Error('Inventario no encontrado.');
      error.status = 404;
      throw error;
    }
    return inventario;
  }

  async crear(datos) {
    const errores = validarInventario(datos);
    if (errores.length > 0) {
      const error = new Error('Datos de inventario invalidos.');
      error.status = 400;
      error.detalles = errores;
      throw error;
    }

    await this.validarReferencias(datos);
    await this.validarDuplicados(datos.serial);

    return InventarioDAO.crear(this.normalizar(datos));
  }

  async actualizar(id, datos) {
    const actual = await InventarioDAO.obtenerPorId(id);
    if (!actual) {
      const error = new Error('Inventario no encontrado.');
      error.status = 404;
      throw error;
    }

    const errores = validarInventario(datos, true);
    if (errores.length > 0) {
      const error = new Error('Datos de inventario invalidos.');
      error.status = 400;
      error.detalles = errores;
      throw error;
    }

    await this.validarReferencias(datos, true);

    const datosActualizados = this.normalizar(datos);

    if (datosActualizados.serial) {
      const inventarioPorSerial = await InventarioDAO.obtenerPorSerial(datosActualizados.serial);
      if (inventarioPorSerial && inventarioPorSerial.id !== Number(id)) {
        const error = new Error('El serial ya se encuentra registrado.');
        error.status = 409;
        throw error;
      }
    }

    return InventarioDAO.actualizar(id, datosActualizados);
  }

  async eliminar(id) {
    const inventario = await InventarioDAO.obtenerPorId(id);
    if (!inventario) {
      const error = new Error('Inventario no encontrado.');
      error.status = 404;
      throw error;
    }

    await InventarioDAO.eliminar(id);
    return { mensaje: 'Inventario eliminado correctamente.' };
  }

  async validarDuplicados(serial) {
    const inventarioPorSerial = await InventarioDAO.obtenerPorSerial(serial.trim());
    if (inventarioPorSerial) {
      const error = new Error('El serial ya se encuentra registrado.');
      error.status = 409;
      throw error;
    }
  }

  async validarReferencias(datos, parcial = false) {
    const validaciones = [
      ['funcionario_id', FuncionarioDAO, 'Funcionario']
    ];

    for (const [campo, dao, nombre] of validaciones) {
      if (!parcial || datos[campo] !== undefined) {
        const registro = await dao.obtenerPorId(datos[campo]);
        if (!registro) {
          const error = new Error(`${nombre} no encontrado para ${campo}.`);
          error.status = 400;
          throw error;
        }
      }
    }
  }

  normalizar(datos) {
    const normalizado = {};

    ['serial', 'descripcion', 'estado_equipo', 'ubicacion', 'fecha_asignacion'].forEach(
      (campo) => {
        if (datos[campo] !== undefined) {
          normalizado[campo] = datos[campo] === null ? null : String(datos[campo]).trim();
        }
      }
    );

    ['funcionario_id'].forEach((campo) => {
      if (datos[campo] !== undefined) {
        normalizado[campo] = Number(datos[campo]);
      }
    });

    if (datos.activo !== undefined) {
      normalizado.activo = datos.activo;
    }

    return normalizado;
  }
}

module.exports = new InventarioService();
