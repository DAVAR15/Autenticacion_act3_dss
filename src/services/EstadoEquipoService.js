const CatalogoService = require('./CatalogoService');
const EstadoEquipoDAO = require('../dao/EstadoEquipoDAO');

module.exports = new CatalogoService(EstadoEquipoDAO, 'Estado de equipo');
