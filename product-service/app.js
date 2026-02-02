require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const Product = require("./src/models/Product.js");
const connectDB = require("./src/config/db")
const { connectProducer } = require('../shared/kafka/producer');
const productRoutes = require("./src/routes/productRoutes.js")

const app = express();
app.use(express.json());

connectDB();


connectProducer();


app.use('/api/products', productRoutes);



const PORT = process.env.PORT || 4002;
app.listen(PORT, () => console.log(`Product Server is running on port ${PORT}`));










