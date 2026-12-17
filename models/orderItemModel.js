const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
    cartId: {
      type: mongoose.SchemaTypes.ObjectId,
      ref: 'Carts',
      required: true
    },
    productId: {
      type: mongoose.SchemaTypes.ObjectId,
      ref: 'Products',
      required: true
    },
    orderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Orders',
      required: true
    },
    quantity: {
      type: Number,
      required: true
    },
},{ 
  timestamps: true 
});

const orderItemModel = mongoose.model('OrderItems', orderItemSchema);


module.exports = orderItemModel;
