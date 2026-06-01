const express = require('express');
const TipoEquipoController = require('../controllers/TipoEquipoController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');
const { ROLES } = require('../utils/roles');

const router = express.Router();

router.get('/', authMiddleware, roleMiddleware(ROLES.ADMINISTRADOR, ROLES.DOCENTE), TipoEquipoController.obtenerTodos);
router.get('/:id', authMiddleware, roleMiddleware(ROLES.ADMINISTRADOR, ROLES.DOCENTE), TipoEquipoController.obtenerPorId);
router.post('/', authMiddleware, roleMiddleware(ROLES.ADMINISTRADOR), TipoEquipoController.crear);
router.put('/:id', authMiddleware, roleMiddleware(ROLES.ADMINISTRADOR), TipoEquipoController.actualizar);
router.delete('/:id', authMiddleware, roleMiddleware(ROLES.ADMINISTRADOR), TipoEquipoController.eliminar);

module.exports = router;
