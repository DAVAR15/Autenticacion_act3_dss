function validarInventario(datos, parcial = false) {
  const errores = [];
  const camposPermitidos = [
    'serial',
    'descripcion',
    'funcionario_id',
    'estado_equipo',
    'ubicacion',
    'fecha_asignacion',
    'activo'
  ];
  const camposRecibidos = Object.keys(datos);

  if (parcial && camposRecibidos.length === 0) {
    errores.push('Debe enviar al menos un campo para actualizar.');
  }

  const camposInvalidos = camposRecibidos.filter((campo) => !camposPermitidos.includes(campo));
  if (camposInvalidos.length > 0) {
    errores.push(`Campos no permitidos: ${camposInvalidos.join(', ')}.`);
  }

  ['serial', 'descripcion', 'estado_equipo', 'ubicacion'].forEach((campo) => {
    if (!parcial && (!datos[campo] || String(datos[campo]).trim().length < 2)) {
      errores.push(`El campo ${campo} es obligatorio y debe tener al menos 2 caracteres.`);
    }

    if (datos[campo] !== undefined && String(datos[campo]).trim().length < 2) {
      errores.push(`El campo ${campo} debe tener al menos 2 caracteres.`);
    }
  });

  ['funcionario_id'].forEach((campo) => {
    if (!parcial && !Number.isInteger(Number(datos[campo]))) {
      errores.push(`El campo ${campo} es obligatorio y debe ser numerico.`);
    }

    if (datos[campo] !== undefined && !Number.isInteger(Number(datos[campo]))) {
      errores.push(`El campo ${campo} debe ser numerico.`);
    }
  });

  if (datos.activo !== undefined && typeof datos.activo !== 'boolean') {
    errores.push('El campo activo debe ser booleano.');
  }

  return errores;
}

module.exports = {
  validarInventario
};
