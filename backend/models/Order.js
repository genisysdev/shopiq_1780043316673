const mongoose = require('mongoose');

const TRANSITIONS = {
  Pending: ['Confirmed','Cancelled'], Confirmed: ['Processing','Cancelled'],
  Processing: ['Shipped','Cancelled'], Shipped: ['Delivered'],
  Delivered: [], Cancelled: [], Refunded: [],
};

const orderSchema = new mongoose.Schema({
  user:    { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [{
    product:  { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    name:     String, image: String,
    price:    { type: Number, required: true },
    quantity: { type: Number, required: true, min: 1 },
  }],
  shippingAddress: {
    street: String, city: String, state: String,
    pincode: String, country: { type: String, default: 'India' }
  },
  paymentMethod:  { type: String, required: true, enum: ['cod','upi','card','netbanking'] },
  couponCode:     { type: String, default: null },
  subtotal:       Number, shippingPrice: Number,
  taxPrice:       Number, discountAmount: { type: Number, default: 0 },
  totalPrice:     { type: Number, required: true },
  orderStatus:    { type: String, enum: Object.keys(TRANSITIONS), default: 'Pending' },
  paymentStatus:  { type: String, enum: ['Pending','Paid','Failed','Refunded'], default: 'Pending' },
  trackingNumber: String,
  paidAt:         Date, deliveredAt: Date,
}, { timestamps: true });

orderSchema.index({ user: 1, createdAt: -1 });
orderSchema.methods.canTransitionTo = function (s) { return (TRANSITIONS[this.orderStatus]||[]).includes(s); };

module.exports = mongoose.model('Order', orderSchema);
module.exports.TRANSITIONS = TRANSITIONS;
