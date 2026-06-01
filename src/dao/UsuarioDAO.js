const pool = require('../config/database');

class UsuarioDAO {
  async obtenerTodos() {
    const [rows] = await pool.query(
      'SELECT id, nombre, documento, email, password, rol, activo, fecha_creacion FROM usuarios ORDER BY id DESC'
    );
    return rows;
  }

  async obtenerPorId(id) {
    const [rows] = await pool.query(
      'SELECT id, nombre, documento, email, password, rol, activo, fecha_creacion FROM usuarios WHERE id = ?',
      [id]
    );
    return rows[0] || null;
  }

  async obtenerPorEmail(email) {
    const [rows] = await pool.query(
      'SELECT id, nombre, documento, email, password, rol, activo, fecha_creacion FROM usuarios WHERE email = ?',
      [email]
    );
    return rows[0] || null;
  }

  async obtenerPorDocumento(documento) {
    const [rows] = await pool.query(
      'SELECT id, nombre, documento, email, password, rol, activo, fecha_creacion FROM usuarios WHERE documento = ?',
      [documento]
    );
    return rows[0] || null;
  }

  async contarUsuarios() {
    const [rows] = await pool.query('SELECT COUNT(*) AS total FROM usuarios');
    return rows[0].total;
  }

  async crear(usuario) {
    const { nombre, documento, email, password, rol } = usuario;
    const [result] = await pool.query(
      `INSERT INTO usuarios (nombre, documento, email, password, rol)
       VALUES (?, ?, ?, ?, ?)`,
      [nombre, documento, email, password, rol]
    );

    return this.obtenerPorId(result.insertId);
  }

  async actualizar(id, datos) {
    const campos = [];
    const valores = [];

    Object.entries(datos).forEach(([campo, valor]) => {
      campos.push(`${campo} = ?`);
      valores.push(valor);
    });

    valores.push(id);

    await pool.query(`UPDATE usuarios SET ${campos.join(', ')} WHERE id = ?`, valores);
    return this.obtenerPorId(id);
  }

  async eliminar(id) {
    const [result] = await pool.query('DELETE FROM usuarios WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
}

module.exports = new UsuarioDAO();
