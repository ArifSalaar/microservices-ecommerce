const express = require("express");
const mongoose = require("mongoose");
const { producer, consumer, startKafka } = require("./src/kafka-config-payment");
const connectDB = require("./src/config/db")

const app = express();
app.use(express.json());

// ---------------- MongoDB Setup ----------------
connectDB();
// ---------------- Kafka Setup ----------------
const runPaymentService = async () => {
  await startKafka();

  // Subscribe to OrderCreated events
  await consumer.subscribe({ topic: "OrderCreated", fromBeginning: true });

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      const order = JSON.parse(message.value.toString());
      console.log("Processing payment for order:", order);

      // Simulate payment processing
      const paymentSuccess = true; // <- here you can add real payment logic

   if (paymentSuccess) {
        await producer.send({
          topic: "PaymentSuccess",
          messages: [{ value: JSON.stringify({ orderId: order.id, amount: order.amount }) }]
        });
        console.log("✅ PaymentSuccess sent for order:", order.id);
      } else {
        await producer.send({
          topic: "PaymentFailed",
          messages: [{ value: JSON.stringify({ orderId: order.id }) }]
        });
        console.log("❌ PaymentFailed sent for order:", order.id);
      }

    }
  });
};


// Test endpoint to send OrderCreated
app.post("/test-order", async (req, res) => {
  const testOrder = { id: "order123", amount: 100 };
  await producer.send({
    topic: "OrderCreated",
    messages: [{ value: JSON.stringify(testOrder) }]
  });
  res.send("✅ Test OrderCreated event sent");
});

// ---------------- Start Server ----------------
const PORT = 4004;
app.listen(PORT, () => {
  console.log(`💰 Payment Service running on port ${PORT}`);
  runPaymentService().catch(console.error);
});

// ---------------- Optional Route ----------------
app.get("/", (req, res) => {
  res.send("Payment Service is running");
});
