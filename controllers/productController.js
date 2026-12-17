const productModel = require('../models/productModel');

exports.createProduct = async (req, res) => {
  try {
    const { name, description, price, stock } = req.body;

    const product = await productModel.findOne({ name: name.toLowerCase() });
    if (product) {
      return res.status(400).json({
        message: `Error creating product: Product name:'${name}' already exists`,
      })
    }

    const data = {
      name: name.toLowerCase(),
      description,
      price,
      stock,
      isAvailable: stock > 0 ? true : false
    }

    const savedProduct = new productModel(data);

    await savedProduct.save()

  

    res.status(201).json({
      message: 'Product created successfully',
      data: savedProduct
    })


  } catch (error) {
    res.status(500).json({
       message: error.message
     })
  }
};



exports.getAllProducts = async (req, res) => {
  try {
    const products = await productModel.find().select('name description price stock isAvailable').sort({ createdAt: -1 });

    res.status(200).json({
      message: `Products retrieved successfully and total is ${products.length}`,
      data: products,
    });


  } catch (error) {
    res.status(500).json({
       message: error.message
     })
  }
};




exports.getOneProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await productModel.findById(id).select('name price stock description isAvailable');

    if (!product) {
      return res.status(404).json({
        message: 'Product not found',
      });
    }

    res.status(200).json({
      message: 'Product found successfully',
      data: product,
    });

  } catch (error) {
   res.status(500).json({
       message: error.message
     })
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, price, stock } = req.body;

    const product = await productModel.findById(id);

    if (!product) {
      return res.status(404).json({
        message: 'Product not found',
      });
    }

    const data = {
      name: name.toLowerCase(),
      description,
      price,
      stock,
      isAvailable: stock > 0 ? true : false 
    }

    const updatedProduct = await productModel.findByIdAndUpdate(id, data, {new: true} );

    res.status(200).json({
      message: 'Product updated successfully',
      data: updatedProduct
    })

  } catch (error) {
     res.status(500).json({
       message: error.message
     })
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const {id} = req.params
    const product = await productModel.findById(id)

    
    if (!product) {
      return res.status(404).json({
        message: 'Product not found',
      });
    }

    await productModel.findByIdAndDelete(id, {new: true});


    res.status(200).json({
      message: 'Product deleted successfully',
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


