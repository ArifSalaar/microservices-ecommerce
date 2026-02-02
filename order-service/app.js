require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const Order = require("./src/models/Order.js");
const connectDB = require("./src/config/db");
const { connectProducer, sendEvent } = require('../shared/kafka/producer');
const { createConsumer } = require('../shared/kafka/consumer');
const {runConsumer} = require("./src/consumer.js");

const app = express();
app.use(express.json());


connectDB();
connectProducer();
runConsumer();


// Create new order
app.post('/orders', async (req, res) => {
  try {
    const { userId, products } = req.body;

    // Check stock for each product
    for (let p of products) {
      const stock = stockMap.get(p.productId) ?? 0;
      if (p.quantity > stock) {
        return res.status(400).json({
          message: `Product ${p.productId} is out of stock or insufficient quantity`
        });
      }
    }

    // Calculate total
    const total = products.reduce((sum, p) => sum + p.price * p.quantity, 0);

    const order = await Order.create({
      userId,
      products,
      total,
      status: 'PENDING'
    });

    await sendEvent('OrderCreated', order);
    res.status(201).json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
});

// Payment success consumer
createConsumer(
  'order-group',
  'PaymentSuccess',
  async (data) => {
    await Order.findByIdAndUpdate(data.orderId, { status: 'PAID' });
    console.log('✅ Order marked as PAID:', data.orderId);
  }
);







const PORT = process.env.PORT || 4003;
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));