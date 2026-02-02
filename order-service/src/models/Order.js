const mongoose = require('mongoose');

module.exports = mongoose.model(
  'Order',
  new mongoose.Schema({
    userId: String,
    products: Array,
    total: Number,
    status: String
  })
);
