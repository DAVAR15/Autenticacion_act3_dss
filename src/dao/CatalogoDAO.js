const pool = require('../config/database');

class CatalogoDAO {
  constructor(tabla) {
    this.tabla = tabla;
  }

  async obtenerTodos() {
    const [rows] = await pool.query(
      `SELECT id, nombre, descripcion, activo, fecha_creacion FROM ${this.tabla} ORDER BY id DESC`
    );
    return rows;
  }

  async obtenerPorId(id) {
    const [rows] = await pool.query(
      `SELECT id, nombre, descripcion, activo, fecha_creacion FROM ${this.tabla} WHERE id = ?`,
      [id]
    );
    return rows[0] || null;
  }

  async obtenerPorNombre(nombre) {
    const [rows] = await pool.query(
      `SELECT id, nombre, descripcion, activo, fecha_creacion FROM ${this.tabla} WHERE nombre = ?`,
      [nombre]
    );
    return rows[0] || null;
  }

  async crear(datos) {
    const [result] = await pool.query(
      `INSERT INTO ${this.tabla} (nombre, descripcion, activo) VALUES (?, ?, ?)`,
      [datos.nombre, datos.descripcion || null, datos.activo ?? true]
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
    await pool.query(`UPDATE ${this.tabla} SET ${campos.join(', ')} WHERE id = ?`, valores);
    return this.obtenerPorId(id);
  }

  async eliminar(id) {
    const [result] = await pool.query(`DELETE FROM ${this.tabla} WHERE id = ?`, [id]);
    return result.affectedRows > 0;
  }
}

module.exports = CatalogoDAO;
