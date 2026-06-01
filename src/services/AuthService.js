const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const UsuarioDAO = require('../dao/UsuarioDAO');
const { validarLogin } = require('../utils/validaciones');
const { excluirPassword } = require('../utils/respuestas');

class AuthService {
  async login(datos) {
    const errores = validarLogin(datos);
    if (errores.length > 0) {
      const error = new Error('Credenciales invalidas.');
      error.status = 400;
      error.detalles = errores;
      throw error;
    }

    const usuario = await UsuarioDAO.obtenerPorEmail(datos.email.trim().toLowerCase());
    if (!usuario || !usuario.activo) {
      const error = new Error('Email o contrasena incorrectos.');
      error.status = 401;
      throw error;
    }

    const passwordValido = await bcrypt.compare(datos.password, usuario.password);
    if (!passwordValido) {
      const error = new Error('Email o contrasena incorrectos.');
      error.status = 401;
      throw error;
    }

    const payload = {
      id: usuario.id,
      email: usuario.email,
      rol: String(usuario.rol).toLowerCase()
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || '8h'
    });

    return {
      mensaje: 'Inicio de sesion exitoso.',
      token,
      usuario: {
        ...excluirPassword(usuario),
        rol: String(usuario.rol).toLowerCase()
      }
    };
  }
}

module.exports = new AuthService();
