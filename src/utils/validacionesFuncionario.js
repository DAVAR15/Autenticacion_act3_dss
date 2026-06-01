const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validarFuncionario(datos, parcial = false) {
  const errores = [];
  const camposPermitidos = [
    'nombres',
    'apellidos',
    'documento',
    'email',
    'cargo',
    'dependencia',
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

  ['nombres', 'apellidos', 'cargo', 'dependencia'].forEach((campo) => {
    if (!parcial && (!datos[campo] || String(datos[campo]).trim().length < 2)) {
      errores.push(`El campo ${campo} es obligatorio y debe tener al menos 2 caracteres.`);
    }

    if (datos[campo] !== undefined && String(datos[campo]).trim().length < 2) {
      errores.push(`El campo ${campo} debe tener al menos 2 caracteres.`);
    }
  });

  if (!parcial && (!datos.documento || String(datos.documento).trim().length < 3)) {
    errores.push('El documento es obligatorio y debe tener al menos 3 caracteres.');
  }

  if (datos.documento !== undefined && String(datos.documento).trim().length < 3) {
    errores.push('El documento debe tener al menos 3 caracteres.');
  }

  if (!parcial && (!datos.email || !emailRegex.test(String(datos.email).trim()))) {
    errores.push('El email es obligatorio y debe tener un formato valido.');
  }

  if (datos.email !== undefined && !emailRegex.test(String(datos.email).trim())) {
    errores.push('El email no tiene un formato valido.');
  }

  if (datos.activo !== undefined && typeof datos.activo !== 'boolean') {
    errores.push('El campo activo debe ser booleano.');
  }

  return errores;
}

module.exports = {
  validarFuncionario
};
