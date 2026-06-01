const bcrypt = require('bcrypt');
const UsuarioDAO = require('../dao/UsuarioDAO');
const { validarRegistroUsuario, validarActualizacionUsuario } = require('../utils/validaciones');
const { excluirPassword, excluirPasswords } = require('../utils/respuestas');

class UsuarioService {
  async obtenerTodos() {
    const usuarios = await UsuarioDAO.obtenerTodos();
    return excluirPasswords(usuarios);
  }

  async obtenerPorId(id) {
    const usuario = await UsuarioDAO.obtenerPorId(id);
    if (!usuario) {
      const error = new Error('Usuario no encontrado.');
      error.status = 404;
      throw error;
    }

    return excluirPassword(usuario);
  }

  async existenUsuarios() {
    const total = await UsuarioDAO.contarUsuarios();
    return total > 0;
  }

  async crear(datos) {
    const errores = validarRegistroUsuario(datos);
    if (errores.length > 0) {
      const error = new Error('Datos de usuario invalidos.');
      error.status = 400;
      error.detalles = errores;
      throw error;
    }

    await this.validarDuplicados(datos.email, datos.documento);

    const saltRounds = Number(process.env.BCRYPT_SALT_ROUNDS) || 10;
    const passwordHash = await bcrypt.hash(datos.password, saltRounds);

    const usuarioCreado = await UsuarioDAO.crear({
      nombre: datos.nombre.trim(),
      documento: datos.documento.trim(),
      email: datos.email.trim().toLowerCase(),
      password: passwordHash,
      rol: String(datos.rol).toLowerCase()
    });

    return excluirPassword(usuarioCreado);
  }

  async actualizar(id, datos) {
    const usuarioActual = await UsuarioDAO.obtenerPorId(id);
    if (!usuarioActual) {
      const error = new Error('Usuario no encontrado.');
      error.status = 404;
      throw error;
    }

    const errores = validarActualizacionUsuario(datos);
    if (errores.length > 0) {
      const error = new Error('Datos de actualizacion invalidos.');
      error.status = 400;
      error.detalles = errores;
      throw error;
    }

    const datosActualizados = { ...datos };

    if (datosActualizados.email) {
      datosActualizados.email = datosActualizados.email.trim().toLowerCase();
      const usuarioPorEmail = await UsuarioDAO.obtenerPorEmail(datosActualizados.email);
      if (usuarioPorEmail && usuarioPorEmail.id !== Number(id)) {
        const error = new Error('El email ya se encuentra registrado.');
        error.status = 409;
        throw error;
      }
    }

    if (datosActualizados.documento) {
      datosActualizados.documento = datosActualizados.documento.trim();
      const usuarioPorDocumento = await UsuarioDAO.obtenerPorDocumento(datosActualizados.documento);
      if (usuarioPorDocumento && usuarioPorDocumento.id !== Number(id)) {
        const error = new Error('El documento ya se encuentra registrado.');
        error.status = 409;
        throw error;
      }
    }

    if (datosActualizados.nombre) {
      datosActualizados.nombre = datosActualizados.nombre.trim();
    }

    if (datosActualizados.rol) {
      datosActualizados.rol = String(datosActualizados.rol).toLowerCase();
    }

    if (datosActualizados.password) {
      const saltRounds = Number(process.env.BCRYPT_SALT_ROUNDS) || 10;
      datosActualizados.password = await bcrypt.hash(datosActualizados.password, saltRounds);
    }

    const usuarioActualizado = await UsuarioDAO.actualizar(id, datosActualizados);
    return excluirPassword(usuarioActualizado);
  }

  async eliminar(id) {
    const usuario = await UsuarioDAO.obtenerPorId(id);
    if (!usuario) {
      const error = new Error('Usuario no encontrado.');
      error.status = 404;
      throw error;
    }

    await UsuarioDAO.eliminar(id);
    return { mensaje: 'Usuario eliminado correctamente.' };
  }

  async validarDuplicados(email, documento) {
    const usuarioPorEmail = await UsuarioDAO.obtenerPorEmail(email.trim().toLowerCase());
    if (usuarioPorEmail) {
      const error = new Error('El email ya se encuentra registrado.');
      error.status = 409;
      throw error;
    }

    const usuarioPorDocumento = await UsuarioDAO.obtenerPorDocumento(documento.trim());
    if (usuarioPorDocumento) {
      const error = new Error('El documento ya se encuentra registrado.');
      error.status = 409;
      throw error;
    }
  }
}

module.exports = new UsuarioService();
