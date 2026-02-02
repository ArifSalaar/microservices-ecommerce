const kafka = require('./client');

const createConsumer = async (groupId, topic, handler) => {
  if (!groupId) {
    throw new Error('Kafka consumer groupId is required');
  }

  const consumer = kafka.consumer({ groupId });

  await consumer.connect();
  await consumer.subscribe({ topic, fromBeginning: true });

  console.log(`Kafka consumer started: ${groupId}, topic: ${topic}`);

  await consumer.run({
    eachMessage: async ({ message }) => {
      const data = JSON.parse(message.value.toString());
      handler(data);
    },
  });
};

module.exports = { createConsumer };
