// shared/kafka/client.js
const { Kafka } = require("kafkajs");

const kafkaClient = new Kafka({
  clientId: "ecommerce-system",
  brokers: ["localhost:29092"], // host can reach Kafka
});

module.exports = kafkaClient;



// const { Kafka } = require("kafkajs");

// const kafkaClient = new Kafka({
//   clientId: "ecommerce-system",
//   brokers: ["localhost:29092"], // local Kafka
// });

// module.exports = kafkaClient;
