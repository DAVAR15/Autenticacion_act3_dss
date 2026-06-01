const CatalogoService = require('./CatalogoService');
const TipoEquipoDAO = require('../dao/TipoEquipoDAO');

module.exports = new CatalogoService(TipoEquipoDAO, 'Tipo de equipo');
