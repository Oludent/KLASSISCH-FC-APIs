const mongoose = require('mongoose');



const productSchema = new mongoose.Schema({
    name: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    price: {
      type: Number,
      required: true
    },
    stock: {
      type: Number,
      required: true,
      default: 0
    },
    isAvailable: {
      type: Boolean,
      default: true
    }
},{
  timestamps: true
});


const productModel = mongoose.model('Products', productSchema);



module.exports = productModel

