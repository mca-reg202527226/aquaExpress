const mongoose = require('mongoose');
const productSchema = new mongoose.Schema({
    name: {
        type: String,       
        required: [true, 'Product name is required'],
        trim : true,
        maxlength: [100, 'Product name must not exceed 100 characters'] 
    },
    description: {
        type: String,
        trim: true,

    },
   Price: {

        type: Number    ,
        required: [true, 'Product price is required'],
            min: [0, 'Product price must be a positive number']
    },
    category: {
        type: String,
        enum : ['Electronics', 'Clothing', 'Books', 'Home', 'Beauty', 'Sports', 'Toys'],
        required: [true, 'Product category is required']
    },
    stock: {
        type: Number,
        default: 0, 
        min: [0, 'Stock must be a positive number']
    },
    isActive: {
        type: Boolean,
        default: true
    },
    timestamps: true
});


module.exports = mongoose.model('Product', productSchema);
