const mongoose = require('mongoose');

const HerbSchema = new mongoose.Schema({
    herbName: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    //stock: { type: Number, required: true },
    //category: { type: String },
    //image: { type: String }, // URL for the herb image
});

module.exports = mongoose.model('Herb', HerbSchema);