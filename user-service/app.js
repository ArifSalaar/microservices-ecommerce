require('dotenv').config();
const express = require("express");
const mongoose = require("mongoose");
const connectDB = require('./src/config/db');
const authRoutes = require("./src/routes/authRoutes")
const app = express();
app.use(express.json());

connectDB();

app.use('/auth', authRoutes);



const PORT = process.env.PORT || 4001;
app.listen(PORT, () => console.log(`User Server is running on port ${PORT}`));