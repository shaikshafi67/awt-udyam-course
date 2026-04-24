const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/authController');

const authController = new AuthController();

router.post('/register', authController.register);

router.get('/test', (req, res) => {
    res.json({message: "test route"});
});

module.exports = router;