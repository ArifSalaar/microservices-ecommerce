require("dotenv").config();
const { createConsumer } = require("../../shared/kafka/consumer");

// In-memory stock map
const stockMap = new Map();

const runConsumer = async () => {
  await createConsumer(
    "order-service-group",
    "StockUpdated",
    async (product) => {
      console.log("🛒 Product received in Order Service:", product);
     
       // Update local stock map
      stockMap.set(product.productId, product.stock);
    }
  );
};

module.exports = { runConsumer, stockMap };



