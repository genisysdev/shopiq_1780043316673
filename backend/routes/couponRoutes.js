const router = require('express').Router();
const { applyCoupon, getCoupons, createCoupon, toggleCoupon, deleteCoupon } = require('../controllers/couponController');
const { protect, adminOnly } = require('../middleware/authMiddleware');
router.post('/apply', applyCoupon);
router.get('/', protect, adminOnly, getCoupons);
router.post('/', protect, adminOnly, createCoupon);
router.put('/:id/toggle', protect, adminOnly, toggleCoupon);
router.delete('/:id', protect, adminOnly, deleteCoupon);
module.exports = router;
