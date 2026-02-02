const express = require("express");
const mongoose = require("mongoose");
const User = require("../models/User");


const register = async(req, res) =>{
   const hashed = await bcrypt.hash(req.body.password, 10);
  const user = await User.create({ ...req.body, password: hashed });
  res.json(user);
}


const login = async (req, res) =>{
    const user = await User.findOne({ email: req.body.email });
  if (!user) return res.status(404).send('User not found');

  const ok = await bcrypt.compare(req.body.password, user.password);
  if (!ok) return res.status(401).send('Invalid password');

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
  res.json({ token });
}


module.exports = {register, login}