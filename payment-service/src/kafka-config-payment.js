const { Kafka } = require("kafkajs");

const kafka = new Kafka({
  clientId: "payment-service",
  brokers: ["localhost:9092"] // Kafka broker
});

const producer = kafka.producer();
const consumer = kafka.consumer({ groupId: "payment-group" });

const startKafka = async () => {
  await producer.connect();
  console.log("✅ Kafka Producer connected");

  await consumer.connect();
  console.log("✅ Kafka Consumer connected");
};

// Only start Kafka if this file is run directly
if (require.main === module) {
  startKafka().catch(console.error);
}

module.exports = {
  producer,
  consumer,
  startKafka
};
