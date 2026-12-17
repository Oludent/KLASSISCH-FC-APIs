const cartModel = require('../models/cartModel')
const productModel = require('../models/productModel')
const playerModel = require('../models/playerModel')

exports.addToCart = async (req, res)=>{
    try {
        const {id} = req.player;
        const {productId, quantity} = req.body

        const player = await playerModel.findById(id)

        if(!player){
            return res.status(400).json({
                message: `You are not a registered user`
            })
        }

        const product = await productModel.findById(productId)

        if(!product){
            return res.status(400).json({
                message: `Product is not available`
            })
        }

        if(!quantity || quantity <= 0){
            return res.status(400).json({
                message: `Quantity must be at least 1`
            })
        }

        if(quantity > product.stock){
             return res.status(404).json({
                message: `Insufficient stock`
            })
        }
        const data = {
            name: product.name,
            productId,
            playerId: id,
            quantity,
            totalPrice: product.price * quantity
        }

    const addedCart = await cartModel.findOneAndUpdate({ playerId: id, productId: productId}, data, { new: true, upsert: true }).populate('productId playerId', 'playerFullName email phoneNumber name price stock')

    res.status(201).json({
        message: `Add Product to Cart Successfully`,
        data: addedCart
    })


    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}



exports.removeFromCart = async (req, res)=>{
    try {
        const {id} = req.player;
        const {cartItemId} = req.params;
        const {productId} = req.body

        const player = await playerModel.findById(id)

        if(!player){
            return res.status(400).json({
                message: `You are not a registered user`
            })
        }

        const product = await productModel.findById(productId)

        if(!product){
            return res.status(400).json({
                message: `Product is not available`
            })
        }

        const cartItem = await cartModel.findOne(cartItemId)

        if(!cartItem || cartItem < 1){
            return res.status(404).json({
                message: `Product is not in the cart`
            })
        }

        await cartModel.findByIdAndDelete(cartItemId)

        res.status(200).json({
            message: `Product removed from cart successfully`
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}


exports.getCartItems = async (req, res)=>{
    try {
        const {id} = req.player;
        const cartItems = await cartModel.find({playerId: id}).populate('productId playerId', 'playerFullName email phoneNumber name price stock')

        if(cartItems.length === 0){
            return res.status(404).json({
                message: `Cart is empty`
            })
        }

        res.status(200).json({
            message: `Cart items retrieved successfully`,
            data: cartItems
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}