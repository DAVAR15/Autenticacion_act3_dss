const pool = require('../config/database');

const SELECT_INVENTARIO = `
  SELECT
    i.id,
    i.serial,
    i.descripcion,
    i.funcionario_id,
    CONCAT(f.nombres, ' ', f.apellidos) AS funcionario,
    f.documento AS funcionario_documento,
    i.estado_equipo,
    i.ubicacion,
    i.fecha_asignacion,
    i.activo,
    i.fecha_creacion
  FROM inventarios i
  INNER JOIN funcionarios f ON f.id = i.funcionario_id
`;

class InventarioDAO {
  async obtenerTodos() {
    const [rows] = await pool.query(`${SELECT_INVENTARIO} ORDER BY i.id DESC`);
    return rows;
  }

  async obtenerPorId(id) {
    const [rows] = await pool.query(`${SELECT_INVENTARIO} WHERE i.id = ?`, [id]);
    return rows[0] || null;
  }

  async obtenerPorSerial(serial) {
    const [rows] = await pool.query('SELECT id FROM inventarios WHERE serial = ?', [serial]);
    return rows[0] || null;
  }

  async crear(datos) {
    const [result] = await pool.query(
      `INSERT INTO inventarios (
        serial,
        descripcion,
        funcionario_id,
        estado_equipo,
        ubicacion,
        fecha_asignacion,
        activo
      ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        datos.serial,
        datos.descripcion,
        datos.funcionario_id,
        datos.estado_equipo,
        datos.ubicacion,
        datos.fecha_asignacion || null,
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
    await pool.query(`UPDATE inventarios SET ${campos.join(', ')} WHERE id = ?`, valores);
    return this.obtenerPorId(id);
  }

  async eliminar(id) {
    const [result] = await pool.query('DELETE FROM inventarios WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
}

module.exports = new InventarioDAO();
