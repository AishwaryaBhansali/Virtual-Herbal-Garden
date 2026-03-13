const mongoose = require('mongoose');

// Define the Plant schema
const PlantSchema = new mongoose.Schema({
    common_name: { type: String, required: true }, // Changed from 'name' to 'common_name'
    botanical_name: { type: String }, // Changed from 'botanicalName' to 'botanical_name'
    habitat: { type: String }, // Updated field name
    medicinal_uses: [{ type: String }],
    cultivation_techniques: [{ type : String }] // Changed from 'medicinalUses' to 'medicinal_uses'
});

// Create the Plant model
const Plant = mongoose.model('Plant', PlantSchema);

module.exports = Plant;