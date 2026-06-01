const CatalogoController = require('./CatalogoController');
const TipoEquipoService = require('../services/TipoEquipoService');

module.exports = new CatalogoController(TipoEquipoService, 'tipos');
