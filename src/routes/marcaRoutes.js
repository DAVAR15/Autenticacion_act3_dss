const express = require('express');
const MarcaController = require('../controllers/MarcaController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');
const { ROLES } = require('../utils/roles');

const router = express.Router();

router.get('/', authMiddleware, roleMiddleware(ROLES.ADMINISTRADOR, ROLES.DOCENTE), MarcaController.obtenerTodos);
router.get('/:id', authMiddleware, roleMiddleware(ROLES.ADMINISTRADOR, ROLES.DOCENTE), MarcaController.obtenerPorId);
router.post('/', authMiddleware, roleMiddleware(ROLES.ADMINISTRADOR), MarcaController.crear);
router.put('/:id', authMiddleware, roleMiddleware(ROLES.ADMINISTRADOR), MarcaController.actualizar);
router.delete('/:id', authMiddleware, roleMiddleware(ROLES.ADMINISTRADOR), MarcaController.eliminar);

module.exports = router;
