const express = require('express');
const FuncionarioController = require('../controllers/FuncionarioController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');
const { ROLES } = require('../utils/roles');

const router = express.Router();

router.get('/', authMiddleware, roleMiddleware(ROLES.ADMINISTRADOR, ROLES.DOCENTE), FuncionarioController.obtenerTodos);
router.get('/:id', authMiddleware, roleMiddleware(ROLES.ADMINISTRADOR, ROLES.DOCENTE), FuncionarioController.obtenerPorId);
router.post('/', authMiddleware, roleMiddleware(ROLES.ADMINISTRADOR), FuncionarioController.crear);
router.put('/:id', authMiddleware, roleMiddleware(ROLES.ADMINISTRADOR), FuncionarioController.actualizar);
router.delete('/:id', authMiddleware, roleMiddleware(ROLES.ADMINISTRADOR), FuncionarioController.eliminar);

module.exports = router;
