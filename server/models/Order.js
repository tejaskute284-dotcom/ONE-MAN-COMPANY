const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    customerName: String,
    customerEmail: String,
    items: [{
        product: String,
        quantity: Number,
        price: Number
    }],
    totalAmount: Number,
    status: {
        type: String,
        default: 'Pending', // Pending, Processed, Shipped
    },
    source: {
        type: String,
        default: 'Email', // or Web
    },
    emailContent: String, // Original email content if applicable
}, {
    timestamps: true,
});

module.exports = mongoose.model('Order', orderSchema);
