function validarCatalogo(datos, parcial = false) {
  const errores = [];
  const camposPermitidos = ['nombre', 'descripcion', 'activo'];
  const camposRecibidos = Object.keys(datos);

  if (parcial && camposRecibidos.length === 0) {
    errores.push('Debe enviar al menos un campo para actualizar.');
  }

  const camposInvalidos = camposRecibidos.filter((campo) => !camposPermitidos.includes(campo));
  if (camposInvalidos.length > 0) {
    errores.push(`Campos no permitidos: ${camposInvalidos.join(', ')}.`);
  }

  if (!parcial && (!datos.nombre || String(datos.nombre).trim().length < 2)) {
    errores.push('El nombre es obligatorio y debe tener al menos 2 caracteres.');
  }

  if (datos.nombre !== undefined && String(datos.nombre).trim().length < 2) {
    errores.push('El nombre debe tener al menos 2 caracteres.');
  }

  if (datos.descripcion !== undefined && datos.descripcion !== null && String(datos.descripcion).length > 255) {
    errores.push('La descripcion no puede superar 255 caracteres.');
  }

  if (datos.activo !== undefined && typeof datos.activo !== 'boolean') {
    errores.push('El campo activo debe ser booleano.');
  }

  return errores;
}

module.exports = {
  validarCatalogo
};
