const mongoose = require('mongoose')

const itemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  quantity: { type: Number, required: true },
  price: { type: Number, required: true },
  totalPrice: { type: Number, required: true }
})

const orderSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String },
    room: { type: String },
    mode: { type: String, enum: ['inside', 'takeaway'], default: 'inside' },
    items: [itemSchema],
    total: { type: Number, required: true },
    status: { type: String, enum: ['pending', 'done'], default: 'pending' }
  },
  { timestamps: true }
)

module.exports = mongoose.model('Order', orderSchema)
