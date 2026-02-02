const { Kafka } = require("kafkajs");

const kafka = new Kafka({
  clientId: "notification-service",
  brokers: ["localhost:9092"], // use localhost for now
});

const producer = kafka.producer();
const consumer = kafka.consumer({ groupId: "notification-group" });

const startKafka = async () => {
  await producer.connect();
  console.log("✅ Kafka Producer connected");

  await consumer.connect();
  console.log("✅ Kafka Consumer connected");
};

module.exports = { kafka, producer, consumer, startKafka };




// const { Kafka } = require("kafkajs");

// const kafka = new Kafka({
//   clientId: "notification-service",
//   brokers: ["localhost:9092"] // match your running Kafka broker
// });

// const producer = kafka.producer();
// const consumer = kafka.consumer({ groupId: "notification-group" });

// const startKafka = async () => {
//   await producer.connect();
//   console.log("✅ Kafka Producer connected");

//   await consumer.connect();
//   console.log("✅ Kafka Consumer connected");
// };

// module.exports = { kafka, producer, consumer, startKafka };
