const router = require('express').Router();

const{addToCart, removeFromCart, getCartItems } = require('../controllers/cartController')

const {authenticate} = require('../middleware/playerAuthorization')


router.post('/add-to-cart', authenticate, addToCart)

router.delete('/remove-from-cart', authenticate, removeFromCart)

router.get('/get-cart-items', authenticate, getCartItems)



module.exports = router