require('dotenv').config()
const mongoose = require('mongoose')
const app = require('./app')

const PORT = process.env.PORT || 3000
const MONGOURL = process.env.MONGOURL

async function connectDB() {
  if (!MONGOURL) {
    console.error('MONGOURL not set. Set process.env.MONGOURL')
    process.exit(1)
  }
  await mongoose.connect(MONGOURL)
  console.log('DB connected')
}

app.listen(PORT, async () => {
  console.log(`Server running on port ${PORT}`)
  try {
    await connectDB()
  } catch (err) {
    console.error('DB connection failed:', err.message)
  }
})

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