require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');

const authRoutes = require('./src/routes/authRoutes');
const usuarioRoutes = require('./src/routes/usuarioRoutes');
const funcionarioRoutes = require('./src/routes/funcionarioRoutes');
const inventarioRoutes = require('./src/routes/inventarioRoutes');
const estadoEquipoRoutes = require('./src/routes/estadoEquipoRoutes');
const marcaRoutes = require('./src/routes/marcaRoutes');
const tipoEquipoRoutes = require('./src/routes/tipoEquipoRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use('/demo', express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.json({
    mensaje: 'API REST Autenticacion_Act3dss',
    version: '1.0.0',
    rutas: {
      auth: '/api/auth/login',
      usuarios: '/api/usuarios',
      funcionarios: '/api/funcionarios',
      inventarios: '/api/inventarios',
      estadosEquipos: '/api/estados-equipos',
      marcas: '/api/marcas',
      tiposEquipos: '/api/tipos-equipos',
      demoVisual: '/demo'
    }
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/usuarios', usuarioRoutes);
app.use('/api/funcionarios', funcionarioRoutes);
app.use('/api/inventarios', inventarioRoutes);
app.use('/api/estados-equipos', estadoEquipoRoutes);
app.use('/api/marcas', marcaRoutes);
app.use('/api/tipos-equipos', tipoEquipoRoutes);

app.use((req, res) => {
  res.status(404).json({ mensaje: 'Ruta no encontrada' });
});

app.use((error, req, res, next) => {
  console.error(error);

  if (error.code === 'ER_ROW_IS_REFERENCED_2') {
    return res.status(409).json({
      mensaje: 'No se puede eliminar el registro porque tiene informacion relacionada.'
    });
  }

  res.status(error.status || 500).json({
    mensaje: error.message || 'Error interno del servidor',
    detalles: error.detalles
  });
});

app.listen(PORT, () => {
  console.log(`Servidor ejecutandose en http://localhost:${PORT}`);
});

module.exports = app;
