const express = require('express');
const UsuarioController = require('../controllers/UsuarioController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');
const permitirPrimerUsuarioOAdministrador = require('../middlewares/bootstrapUsuarioMiddleware');
const { ROLES } = require('../utils/roles');

const router = express.Router();

router.get(
  '/',
  authMiddleware,
  roleMiddleware(ROLES.ADMINISTRADOR, ROLES.DOCENTE),
  UsuarioController.obtenerTodos
);

router.get(
  '/:id',
  authMiddleware,
  roleMiddleware(ROLES.ADMINISTRADOR, ROLES.DOCENTE),
  UsuarioController.obtenerPorId
);

router.post('/', permitirPrimerUsuarioOAdministrador, UsuarioController.crear);

router.put(
  '/:id',
  authMiddleware,
  roleMiddleware(ROLES.ADMINISTRADOR),
  UsuarioController.actualizar
);

router.delete(
  '/:id',
  authMiddleware,
  roleMiddleware(ROLES.ADMINISTRADOR),
  UsuarioController.eliminar
);

module.exports = router;
