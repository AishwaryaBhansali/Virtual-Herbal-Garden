const express = require('express');
const Cart = require('../models/cart'); // Import Cart model
const router = express.Router();

// Add an item to the cart
router.post('/add', async (req, res) => {
    try {
        const { username, itemType, itemName, description, price } = req.body;

        // Validate the required fields
        if (!username || !itemType || !itemName || !description || !price ) {
            return res.status(400).json({
                error: 'username, itemType, itemName, description, price are required.'
            });
        }

        // Find the user's cart
        let cart = await Cart.findOne({ username });

        if (!cart) {
            // If no cart exists, create a new one
            cart = new Cart({ username, items: [] });
        }

        // Check if the item already exists in the cart
        const existingItem = cart.items.find(
            item => item.itemType === itemType && item.itemName === itemName
        );

        if (existingItem) {
            // If the item exists, update its quantity and details
            existingItem.description = description;
            existingItem.price = price;
        } else {
            // Add the new item to the cart
            cart.items.push({ itemType, itemName, description, price });
        }

        await cart.save();
        res.status(200).json({ message: 'Item added to cart successfully.', cart });
    } catch (error) {
        console.error('Error adding item to cart:', error);
        res.status(500).json({ error: 'Internal server error.' });
    }
});

// Remove an item from the cart
router.delete('/remove', async (req, res) => {
    try {
        const { username, itemType, itemName } = req.body;

        // Validate the required fields
        if (!username || !itemType || !itemName) {
            return res.status(400).json({
                error: 'username, itemType, and itemName are required.'
            });
        }

        // Find the user's cart
        const cart = await Cart.findOne({ username });
        if (!cart) {
            return res.status(404).json({ error: 'Cart not found for the specified user.' });
        }

        // Find the index of the item to remove
        const itemIndex = cart.items.findIndex(
            item => item.itemType === itemType && item.itemName === itemName
        );

        if (itemIndex === -1) {
            return res.status(404).json({ error: 'Item not found in the cart.' });
        }

        // Remove the item from the cart
        const removedItem = cart.items.splice(itemIndex, 1);

        await cart.save();
        res.status(200).json({ message: 'Item removed from cart successfully.', removedItem });
    } catch (error) {
        console.error('Error removing item from cart:', error);
        res.status(500).json({ error: 'Internal server error.' });
    }
});

module.exports = router;
