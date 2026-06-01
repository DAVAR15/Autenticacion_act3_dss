const FuncionarioDAO = require('../dao/FuncionarioDAO');
const { validarFuncionario } = require('../utils/validacionesFuncionario');

class FuncionarioService {
  async obtenerTodos() {
    return FuncionarioDAO.obtenerTodos();
  }

  async obtenerPorId(id) {
    const funcionario = await FuncionarioDAO.obtenerPorId(id);
    if (!funcionario) {
      const error = new Error('Funcionario no encontrado.');
      error.status = 404;
      throw error;
    }
    return funcionario;
  }

  async crear(datos) {
    const errores = validarFuncionario(datos);
    if (errores.length > 0) {
      const error = new Error('Datos de funcionario invalidos.');
      error.status = 400;
      error.detalles = errores;
      throw error;
    }

    await this.validarDuplicados(datos.email, datos.documento);

    return FuncionarioDAO.crear(this.normalizar(datos));
  }

  async actualizar(id, datos) {
    const actual = await FuncionarioDAO.obtenerPorId(id);
    if (!actual) {
      const error = new Error('Funcionario no encontrado.');
      error.status = 404;
      throw error;
    }

    const errores = validarFuncionario(datos, true);
    if (errores.length > 0) {
      const error = new Error('Datos de funcionario invalidos.');
      error.status = 400;
      error.detalles = errores;
      throw error;
    }

    const datosActualizados = this.normalizar(datos);

    if (datosActualizados.email) {
      const funcionarioPorEmail = await FuncionarioDAO.obtenerPorEmail(datosActualizados.email);
      if (funcionarioPorEmail && funcionarioPorEmail.id !== Number(id)) {
        const error = new Error('El email ya se encuentra registrado.');
        error.status = 409;
        throw error;
      }
    }

    if (datosActualizados.documento) {
      const funcionarioPorDocumento = await FuncionarioDAO.obtenerPorDocumento(datosActualizados.documento);
      if (funcionarioPorDocumento && funcionarioPorDocumento.id !== Number(id)) {
        const error = new Error('El documento ya se encuentra registrado.');
        error.status = 409;
        throw error;
      }
    }

    return FuncionarioDAO.actualizar(id, datosActualizados);
  }

  async eliminar(id) {
    const funcionario = await FuncionarioDAO.obtenerPorId(id);
    if (!funcionario) {
      const error = new Error('Funcionario no encontrado.');
      error.status = 404;
      throw error;
    }

    await FuncionarioDAO.eliminar(id);
    return { mensaje: 'Funcionario eliminado correctamente.' };
  }

  async validarDuplicados(email, documento) {
    const funcionarioPorEmail = await FuncionarioDAO.obtenerPorEmail(email.trim().toLowerCase());
    if (funcionarioPorEmail) {
      const error = new Error('El email ya se encuentra registrado.');
      error.status = 409;
      throw error;
    }

    const funcionarioPorDocumento = await FuncionarioDAO.obtenerPorDocumento(documento.trim());
    if (funcionarioPorDocumento) {
      const error = new Error('El documento ya se encuentra registrado.');
      error.status = 409;
      throw error;
    }
  }

  normalizar(datos) {
    const normalizado = {};

    ['nombres', 'apellidos', 'documento', 'cargo', 'dependencia'].forEach((campo) => {
      if (datos[campo] !== undefined) {
        normalizado[campo] = String(datos[campo]).trim();
      }
    });

    if (datos.email !== undefined) {
      normalizado.email = String(datos.email).trim().toLowerCase();
    }

    if (datos.activo !== undefined) {
      normalizado.activo = datos.activo;
    }

    return normalizado;
  }
}

module.exports = new FuncionarioService();
