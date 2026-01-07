const Product = require('../models/product.model')

exports.createProduct = async (req, res) => {
  try {
    const { title, price, image } = req.body
    await Product.create({ title, price, image })
    res.status(201).json({ msg: 'Product added successfully' })
  } catch (err) {
    res.status(500).json({ msg: err.message })
  }
}

exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find()
    res.json({ products })
  } catch (err) {
    res.status(500).json({ msg: err.message })
  }
}

exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id)
    if (!product) return res.status(404).json({ msg: 'Product not found' })
    res.json({ msg: 'Product deleted successfully' })
  } catch (err) {
    res.status(500).json({ msg: err.message })
  }
}