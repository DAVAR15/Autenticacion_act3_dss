const express = require('express');
const EstadoEquipoController = require('../controllers/EstadoEquipoController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');
const { ROLES } = require('../utils/roles');

const router = express.Router();

router.get('/', authMiddleware, roleMiddleware(ROLES.ADMINISTRADOR, ROLES.DOCENTE), EstadoEquipoController.obtenerTodos);
router.get('/:id', authMiddleware, roleMiddleware(ROLES.ADMINISTRADOR, ROLES.DOCENTE), EstadoEquipoController.obtenerPorId);
router.post('/', authMiddleware, roleMiddleware(ROLES.ADMINISTRADOR), EstadoEquipoController.crear);
router.put('/:id', authMiddleware, roleMiddleware(ROLES.ADMINISTRADOR), EstadoEquipoController.actualizar);
router.delete('/:id', authMiddleware, roleMiddleware(ROLES.ADMINISTRADOR), EstadoEquipoController.eliminar);

module.exports = router;
