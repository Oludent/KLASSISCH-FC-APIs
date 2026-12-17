const router = require('express').Router();

const { createProduct, getAllProducts, getOneProduct, updateProduct, deleteProduct} = require('../controllers/productController');

const { createProductValidation } = require('../middleware/productValidation');



router.post('/create-product', createProductValidation, createProduct);
router.get('/all-products', getAllProducts);
router.get('/one-product/:id', getOneProduct);
router.patch('/update-product/:id', updateProduct);
router.delete('/delete-product/:id', deleteProduct);

module.exports = router;