const CatalogoService = require('./CatalogoService');
const MarcaDAO = require('../dao/MarcaDAO');

module.exports = new CatalogoService(MarcaDAO, 'Marca');
