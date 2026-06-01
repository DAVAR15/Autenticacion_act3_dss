class Usuario {
  constructor({ id, nombre, documento, email, password, rol, activo, fecha_creacion }) {
    this.id = id;
    this.nombre = nombre;
    this.documento = documento;
    this.email = email;
    this.password = password;
    this.rol = rol;
    this.activo = activo;
    this.fecha_creacion = fecha_creacion;
  }
}

module.exports = Usuario;
