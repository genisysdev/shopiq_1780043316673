const mongoose = require('mongoose');

const couponSchema = new mongoose.Schema({
  code:               { type: String, required: true, unique: true, uppercase: true },
  description:        String,
  type:               { type: String, enum: ['percentage','fixed'], required: true },
  value:              { type: Number, required: true },
  minOrderAmount:     { type: Number, default: 0 },
  maxDiscountAmount:  { type: Number, default: null },
  usageLimit:         { type: Number, default: null },
  usedCount:          { type: Number, default: 0 },
  perUserLimit:       { type: Number, default: 1 },
  redeemedBy:         [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  isActive:           { type: Boolean, default: true },
  expiresAt:          { type: Date, required: true },
}, { timestamps: true });

module.exports = mongoose.model('Coupon', couponSchema);
