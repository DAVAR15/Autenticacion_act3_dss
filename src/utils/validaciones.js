const { rolesPermitidos } = require('./roles');

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validarRegistroUsuario(datos) {
  const errores = [];
  const { nombre, documento, email, password, rol } = datos;

  if (!nombre || String(nombre).trim().length < 2) {
    errores.push('El nombre es obligatorio y debe tener al menos 2 caracteres.');
  }

  if (!documento || String(documento).trim().length < 3) {
    errores.push('El documento es obligatorio y debe tener al menos 3 caracteres.');
  }

  if (!email || !emailRegex.test(String(email).trim())) {
    errores.push('El email no tiene un formato valido.');
  }

  if (!password || String(password).length < 6) {
    errores.push('La contrasena debe tener al menos 6 caracteres.');
  }

  if (!rol || !rolesPermitidos.includes(String(rol).toLowerCase())) {
    errores.push(`El rol debe ser uno de: ${rolesPermitidos.join(', ')}.`);
  }

  return errores;
}

function validarActualizacionUsuario(datos) {
  const errores = [];
  const camposPermitidos = ['nombre', 'documento', 'email', 'password', 'rol', 'activo'];
  const camposRecibidos = Object.keys(datos);

  if (camposRecibidos.length === 0) {
    errores.push('Debe enviar al menos un campo para actualizar.');
  }

  const camposInvalidos = camposRecibidos.filter((campo) => !camposPermitidos.includes(campo));
  if (camposInvalidos.length > 0) {
    errores.push(`Campos no permitidos: ${camposInvalidos.join(', ')}.`);
  }

  if (datos.nombre !== undefined && String(datos.nombre).trim().length < 2) {
    errores.push('El nombre debe tener al menos 2 caracteres.');
  }

  if (datos.documento !== undefined && String(datos.documento).trim().length < 3) {
    errores.push('El documento debe tener al menos 3 caracteres.');
  }

  if (datos.email !== undefined && !emailRegex.test(String(datos.email).trim())) {
    errores.push('El email no tiene un formato valido.');
  }

  if (datos.password !== undefined && String(datos.password).length < 6) {
    errores.push('La contrasena debe tener al menos 6 caracteres.');
  }

  if (datos.rol !== undefined && !rolesPermitidos.includes(String(datos.rol).toLowerCase())) {
    errores.push(`El rol debe ser uno de: ${rolesPermitidos.join(', ')}.`);
  }

  if (datos.activo !== undefined && typeof datos.activo !== 'boolean') {
    errores.push('El campo activo debe ser booleano.');
  }

  return errores;
}

function validarLogin(datos) {
  const errores = [];

  if (!datos.email || !emailRegex.test(String(datos.email).trim())) {
    errores.push('El email no tiene un formato valido.');
  }

  if (!datos.password) {
    errores.push('La contrasena es obligatoria.');
  }

  return errores;
}

module.exports = {
  validarRegistroUsuario,
  validarActualizacionUsuario,
  validarLogin
};
