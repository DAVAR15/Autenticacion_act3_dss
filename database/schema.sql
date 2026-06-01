DROP DATABASE IF EXISTS autenticacion_act3dss;
CREATE DATABASE autenticacion_act3dss CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE autenticacion_act3dss;

CREATE TABLE usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  documento VARCHAR(30) UNIQUE NOT NULL,
  email VARCHAR(120) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  rol ENUM('administrador','docente') NOT NULL,
  activo BOOLEAN DEFAULT TRUE,
  fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE funcionarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombres VARCHAR(100) NOT NULL,
  apellidos VARCHAR(100) NOT NULL,
  documento VARCHAR(30) UNIQUE NOT NULL,
  email VARCHAR(120) UNIQUE NOT NULL,
  cargo VARCHAR(100) NOT NULL,
  dependencia VARCHAR(100) NOT NULL,
  activo BOOLEAN DEFAULT TRUE,
  fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE estados_equipos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(80) UNIQUE NOT NULL,
  descripcion VARCHAR(255),
  activo BOOLEAN DEFAULT TRUE,
  fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE marcas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(80) UNIQUE NOT NULL,
  descripcion VARCHAR(255),
  activo BOOLEAN DEFAULT TRUE,
  fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE tipos_equipos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(80) UNIQUE NOT NULL,
  descripcion VARCHAR(255),
  activo BOOLEAN DEFAULT TRUE,
  fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE inventarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  serial VARCHAR(80) UNIQUE NOT NULL,
  descripcion VARCHAR(255) NOT NULL,
  funcionario_id INT NOT NULL,
  estado_equipo VARCHAR(80) NOT NULL,
  ubicacion VARCHAR(120) NOT NULL,
  fecha_asignacion DATE,
  activo BOOLEAN DEFAULT TRUE,
  fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_inventarios_funcionario FOREIGN KEY (funcionario_id) REFERENCES funcionarios(id)
);

-- Password de prueba para todos los usuarios insertados: 123456
-- Si desea regenerar hashes, cree usuarios desde POST /api/usuarios para que bcrypt los genere automaticamente.
INSERT INTO usuarios (nombre, documento, email, password, rol, activo) VALUES
('Administrador Inicial', '1000000001', 'admin@act3dss.com', '$2b$10$IaqYL.nd5d1Szu.ugf9hXefpHBi3ARsaM6el1K4jhm9/0aCVyUaz2', 'administrador', TRUE),
('Docente Prueba', '1000000002', 'docente@act3dss.com', '$2b$10$IaqYL.nd5d1Szu.ugf9hXefpHBi3ARsaM6el1K4jhm9/0aCVyUaz2', 'docente', TRUE);

INSERT INTO funcionarios (nombres, apellidos, documento, email, cargo, dependencia, activo) VALUES
('Laura Marcela', 'Gomez Perez', '3000000001', 'laura.gomez@entidad.edu', 'Coordinadora Academica', 'Academica', TRUE),
('Carlos Andres', 'Rojas Diaz', '3000000002', 'carlos.rojas@entidad.edu', 'Docente', 'Sistemas', TRUE),
('Martha Lucia', 'Moreno Ruiz', '3000000003', 'martha.moreno@entidad.edu', 'Administrativa', 'Inventarios', TRUE);

INSERT INTO estados_equipos (nombre, descripcion, activo) VALUES
('Disponible', 'Equipo disponible para asignacion.', TRUE),
('Asignado', 'Equipo asignado a un funcionario.', TRUE),
('Mantenimiento', 'Equipo en mantenimiento tecnico.', TRUE),
('Dado de baja', 'Equipo retirado del inventario operativo.', TRUE);

INSERT INTO marcas (nombre, descripcion, activo) VALUES
('Dell', 'Equipos de computo Dell.', TRUE),
('HP', 'Equipos de computo HP.', TRUE),
('Lenovo', 'Equipos de computo Lenovo.', TRUE),
('Epson', 'Impresoras y perifericos Epson.', TRUE);

INSERT INTO tipos_equipos (nombre, descripcion, activo) VALUES
('Portatil', 'Computador portatil.', TRUE),
('Escritorio', 'Computador de escritorio.', TRUE),
('Impresora', 'Equipo de impresion.', TRUE),
('Monitor', 'Pantalla o monitor externo.', TRUE);

INSERT INTO inventarios (
  serial,
  descripcion,
  funcionario_id,
  estado_equipo,
  ubicacion,
  fecha_asignacion,
  activo
) VALUES
('SN-DELL-001', 'Portatil Dell Latitude 5420', 1, 'Asignado', 'Bloque A - Oficina 201', '2026-01-15', TRUE),
('SN-HP-002', 'Computador HP ProDesk', 2, 'Asignado', 'Bloque B - Sala 101', '2026-02-01', TRUE),
('SN-EPS-003', 'Impresora Epson EcoTank', 3, 'Disponible', 'Administracion', NULL, TRUE);
