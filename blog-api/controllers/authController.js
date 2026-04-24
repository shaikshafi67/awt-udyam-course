const authService = require('../services/authService');

class AuthController {
    async register(req, res, next) {
        try {
            const { name, email, password } = req.body || {};
            if (!name || !email || !password) {
                return res.status(400).json({ status: 'error', message: 'name, email and password are required' });
            }

            const ret = await authService.registerUser(name, email, password);
            res.json({ status: 'success', message: 'user registered successfully', data: ret });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = AuthController;
