const express = require('express');
const productController = require('../controllers/productController');
const { upload } = require('../config/cloudinary');

const router = express.Router();

router.post('/add-product/:firmId', upload.single('image'), productController.addProduct);
router.get('/:firmId/products', productController.getProductByFirm);
router.delete('/:productId', productController.deleteProductById);

module.exports = router;
