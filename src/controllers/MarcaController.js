const CatalogoController = require('./CatalogoController');
const MarcaService = require('../services/MarcaService');

module.exports = new CatalogoController(MarcaService, 'marcas');
