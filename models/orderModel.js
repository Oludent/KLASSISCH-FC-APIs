const mongoose = require('mongoose');


const orderSchema = new mongoose.Schema({
  User: [{
    playerId: {
      type: mongoose.SchemaTypes.ObjectId,
      ref: 'Players',
      required: true
    },
    guardianId: {
      type: mongoose.SchemaTypes.ObjectId,
      ref: 'Guardians',
      required: true
    }
  }],
    productId: {
      type: mongoose.SchemaTypes.ObjectId,
      ref: 'Products',
      required: true
    },
    quantity: {
      type: Number,
      required: true
    },
    purchasePrice: {
      type: Number,
      required: true
    },
    status: {
      type: String,
      enum: ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'],
      default: 'Pending'
    },
},{ 
  timestamps: true 
});


const orderModel = mongoose.model('Orders', orderSchema);



module.exports = orderModel;