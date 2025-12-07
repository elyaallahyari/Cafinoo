const Order = require('../models/Order')

// ایجاد سفارش جدید
exports.createOrder = async (req, res, next) => {
  try {
    const order = new Order(req.body)
    const savedOrder = await order.save()
    res.status(201).json(savedOrder)
  } catch (err) {
    next(err)
  }
}

// دریافت همه سفارش‌ها
exports.getOrders = async (req, res, next) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 })
    res.status(200).json(orders)
  } catch (err) {
    next(err)
  }
}

// دریافت سفارش با آی‌دی
exports.getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id)
    if (!order) return res.status(404).json({ message: 'Order not found' })
    res.status(200).json(order)
  } catch (err) {
    next(err)
  }
}

// بروزرسانی وضعیت سفارش
exports.updateOrder = async (req, res, next) => {
  try {
    const updated = await Order.findByIdAndUpdate(req.params.id, req.body, {
      new: true
    })
    res.status(200).json(updated)
  } catch (err) {
    next(err)
  }
}

// حذف سفارش
exports.deleteOrder = async (req, res, next) => {
  try {
    await Order.findByIdAndDelete(req.params.id)
    res.status(200).json({ message: 'Order deleted' })
  } catch (err) {
    next(err)
  }
}
