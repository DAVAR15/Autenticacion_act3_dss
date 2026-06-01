const CatalogoController = require('./CatalogoController');
const EstadoEquipoService = require('../services/EstadoEquipoService');

module.exports = new CatalogoController(EstadoEquipoService, 'estados');
