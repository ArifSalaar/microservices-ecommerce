require("dotenv").config();
const express = require("express");
const connectDB = require("./src/config/db"); 
const { startKafka } = require("./src/kafka-config-notification");
const startConsumer = require("./src/notificationConsumer");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 4005;


// ---------------- Test Endpoint ----------------
app.post("/test-payment", async (req, res) => {
  const { orderId, amount } = req.body;

  if (!orderId || !amount) {
    return res.status(400).json({ error: "orderId and amount are required" });
  }

  try {
    await producer.send({
      topic: "PaymentSuccess",
      messages: [{ value: JSON.stringify({ orderId, amount }) }]
    });

    console.log(`💌 Test PaymentSuccess event sent for order ${orderId}`);
    res.json({ message: `Test PaymentSuccess event sent for order ${orderId}` });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to send test payment event" });
  }
});




const startService = async () => {
  await connectDB();         // optional
  await startKafka();
  await startConsumer();

  app.listen(PORT, () => {
    console.log(`💌 Notification Service running on port ${PORT}`);
  });
};

startService().catch(err => console.error(err));
