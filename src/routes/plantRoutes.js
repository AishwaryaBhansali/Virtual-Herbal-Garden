const express = require('express');
const router = express.Router();
const checkJwt = require('../middleware/authMiddleware');
const { getAllPlants, getPlantById } = require('../controller/plantController');

router.get('/search', async (req, res) => {
  try {
      const { query } = req.query; // Get the search query from the URL parameters

      if (!query) {
          return res.status(400).json({ error: 'Search query is required.' });
      }

      // Search the database
      const plants = await Plant.find({
          $or: [
              { common_name: { $regex: query, $options: 'i' } }, // Case-insensitive search for common name
              { botanical_name: { $regex: query, $options: 'i' } } // Case-insensitive search for botanical name
          ]
      });

      if (plants.length === 0) {
          return res.status(404).json({ message: 'No plants found for the given query.' });
      }

      res.status(200).json(plants);
  } catch (error) {
      console.error('Error during plant search:', error);
      res.status(500).json({ error: 'Failed to fetch plants.' });
  }
});


module.exports = router;


