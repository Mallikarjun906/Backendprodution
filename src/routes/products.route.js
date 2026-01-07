const router = require('express').Router()
const productController = require('../controllers/product.controller')

router.get('/products', productController.getProducts)
router.post('/products', productController.createProduct)
router.delete('/products/:id', productController.deleteProduct)

module.exports = router