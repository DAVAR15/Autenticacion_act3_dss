const express = require('express');
const InventarioController = require('../controllers/InventarioController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');
const { ROLES } = require('../utils/roles');

const router = express.Router();

router.get('/', authMiddleware, roleMiddleware(ROLES.ADMINISTRADOR, ROLES.DOCENTE), InventarioController.obtenerTodos);
router.get('/:id', authMiddleware, roleMiddleware(ROLES.ADMINISTRADOR, ROLES.DOCENTE), InventarioController.obtenerPorId);
router.post('/', authMiddleware, roleMiddleware(ROLES.ADMINISTRADOR), InventarioController.crear);
router.put('/:id', authMiddleware, roleMiddleware(ROLES.ADMINISTRADOR), InventarioController.actualizar);
router.delete('/:id', authMiddleware, roleMiddleware(ROLES.ADMINISTRADOR), InventarioController.eliminar);

module.exports = router;
