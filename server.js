const express = require('express');
const dotenv = require("dotenv");
dotenv.config();

const app = express();
const statusRouter = require("./src/routes/serverstatus.route");
const factRouter = require("./src/routes/fact.router");
const productRoutes = require('./src/routes/products.route');
let connection = require("./src/config/db.config");
let registerUser = require('./src/controllers/register.controllers');
let finalproducts = require('../repository/product.repo.js');

app.use(express.json()); // enable JSON body parsing
app.use("/", statusRouter);
app.use("/api", factRouter);
app.use('/v2', productRoutes);

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

let serverStatus = (req, res) => {
  res.json({ msg: "server is running" });
};

module.exports = { app, serverStatus };

const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  title: { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: String, required: true }
});

module.exports = mongoose.model('Product', productSchema);

let getproducts = async () => {
  return await finalproducts.fetchproducts();
}

let createproduct = async (payload) => {
  return await finalproducts.createproduct(payload);
}

module.exports = { getproducts, createproduct };

let router = require('express').Router();
let productcontroller = require('../controllers/product.controller.js');

router.get('/products', productcontroller.getallproducts);
router.post('/products', productcontroller.storeallproduct);

module.exports = router;

let productservice = require('../services/product.service.js');

let getallproducts = async (req, res) => {
  let allproducts = await productservice.getproducts();
  res.status(200).json(allproducts);
}

const storeallproduct = async (req, res) => {
  await productservice.createproduct(req.body);
  res.status(201).json({ message: "product created successfully" });
}

module.exports = { getallproducts, storeallproduct };

let response = () => {
  return { msg: "cat is an animal" };
};

module.exports = response;