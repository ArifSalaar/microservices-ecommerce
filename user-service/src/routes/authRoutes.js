const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { register, login } = require('../controllers/authController');



router.post('/register', register);
router.post('/login', login);



module.exports = router;