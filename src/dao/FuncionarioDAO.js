const pool = require('../config/database');

class FuncionarioDAO {
  async obtenerTodos() {
    const [rows] = await pool.query(
      `SELECT id, nombres, apellidos, documento, email, cargo, dependencia, activo, fecha_creacion
       FROM funcionarios
       ORDER BY id DESC`
    );
    return rows;
  }

  async obtenerPorId(id) {
    const [rows] = await pool.query(
      `SELECT id, nombres, apellidos, documento, email, cargo, dependencia, activo, fecha_creacion
       FROM funcionarios
       WHERE id = ?`,
      [id]
    );
    return rows[0] || null;
  }

  async obtenerPorEmail(email) {
    const [rows] = await pool.query('SELECT id FROM funcionarios WHERE email = ?', [email]);
    return rows[0] || null;
  }

  async obtenerPorDocumento(documento) {
    const [rows] = await pool.query('SELECT id FROM funcionarios WHERE documento = ?', [documento]);
    return rows[0] || null;
  }

  async crear(datos) {
    const [result] = await pool.query(
      `INSERT INTO funcionarios (nombres, apellidos, documento, email, cargo, dependencia, activo)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        datos.nombres,
        datos.apellidos,
        datos.documento,
        datos.email,
        datos.cargo,
        datos.dependencia,
        datos.activo ?? true
      ]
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
    await pool.query(`UPDATE funcionarios SET ${campos.join(', ')} WHERE id = ?`, valores);
    return this.obtenerPorId(id);
  }

  async eliminar(id) {
    const [result] = await pool.query('DELETE FROM funcionarios WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
}

module.exports = new FuncionarioDAO();
