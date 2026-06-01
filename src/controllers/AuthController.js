const AuthService = require('../services/AuthService');

class AuthController {
  async login(req, res, next) {
    try {
      const resultado = await AuthService.login(req.body);
      res.json(resultado);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new AuthController();
