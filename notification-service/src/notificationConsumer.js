const { consumer } = require("./kafka-config-notification");

const startConsumer = async () => {
  // Subscribe to the PaymentSuccess topic
  await consumer.subscribe({ topic: "PaymentSuccess", fromBeginning: true });

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      const payment = JSON.parse(message.value.toString());
      console.log(
        `💌 Notification sent for payment of order ${payment.orderId}, amount: ${payment.amount}`
      );
    }
  });

  console.log("✅ Kafka Consumer for Notification Service is running");
};

module.exports = startConsumer;
