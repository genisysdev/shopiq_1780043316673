const router = require('express').Router();
const { body } = require('express-validator');
const { register, login, getMe, updateMe, toggleWishlist } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const validate = require('../middleware/validateMiddleware');

router.post('/register',
  [body('name').trim().notEmpty(), body('email').isEmail().normalizeEmail(), body('password').isLength({min:6})],
  validate, register);
router.post('/login',
  [body('email').isEmail().normalizeEmail(), body('password').notEmpty()],
  validate, login);
router.get('/me', protect, getMe);
router.put('/me', protect, updateMe);
router.put('/wishlist/:productId', protect, toggleWishlist);
module.exports = router;
