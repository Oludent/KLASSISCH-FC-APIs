const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema({
    productId: {
      type: mongoose.SchemaTypes.ObjectId,
      ref: 'Products',
      required: true
      },
    quantity: {
      type: Number,
      required: true,
      default: 1
      },
    totalPrice: {
      type: Number,
      required: true
    },
    playerId: {
      type: mongoose.SchemaTypes.ObjectId,
      ref: 'Players',
      required: true,
    },
},{ 
    timestamps: true
});


const cartModel = mongoose.model('Carts', cartSchema);

module.exports = cartModel
