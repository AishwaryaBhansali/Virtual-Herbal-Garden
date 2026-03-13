const Plant = require('../models/plantModel');

// Controller to fetch all plants
const getAllPlants = async (req, res) => {
    try {
        const plants = await Plant.find(); // Fetch all plants from the database
        res.status(200).json(plants);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
};

// Controller to fetch a plant by ID
const getPlantById = async (req, res) => {
    try {
        const plant = await Plant.findById(req.params.id); // Fetch plant by ID
        if (!plant) {
            return res.status(404).json({ message: 'Plant not found' });
        }
        res.status(200).json(plant);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
};

module.exports = { getAllPlants, getPlantById };
