const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { productValidation, searchValidation } = require('../middleware/validator');

// Product CRUD routes
router.post('/', productValidation, productController.createProduct);
router.get('/', searchValidation, productController.getProducts);
router.get('/stats/categories', productController.getCategoryStats);
router.get('/stats/price-distribution', productController.getPriceDistribution);
router.get('/:id', productController.getProductById);
router.put('/:id', productValidation, productController.updateProduct);
router.delete('/:id', productController.deleteProduct);

module.exports = router;
