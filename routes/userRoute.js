const router = require('express').Router();

const { signup, login, profile } = require('../controller/userController');

const authMiddleware = require('../middleware/authMiddleware');

router.route('/signup').post(signup);
router.route('/login').post(login);
router.route('/profile').get(authMiddleware, profile);



module.exports = router;