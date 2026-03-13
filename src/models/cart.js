const mongoose = require('mongoose');

// Define the schema for each item in the cart
const CartItemSchema = new mongoose.Schema({
    itemType: { 
        type: String, 
        enum: ['herbName', 'seedName', 'toolName', 'planterName'], // Restrict to valid item types
        required: true 
    },
    itemName: { type: String, required: true }, // Common name field for all item types
    description: { type: String, required: true }, // Description of the item
    price: { type: Number, required: true }, // Price of the item
});

// Define the cart schema
const CartSchema = new mongoose.Schema({
    username: { type: String, required: true }, // Associate the cart with a user
    items: [CartItemSchema] // Array of cart items
});

module.exports = mongoose.model('Cart', CartSchema);
