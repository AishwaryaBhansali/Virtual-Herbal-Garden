const express = require('express');
const Herb = require('../models/herb');
const router = express.Router();

router.get('/', async (req, res) => {
    const herbs = await Herb.find();
    res.json(herbs);
});

router.post('/', async (req, res) => {
    const herb = new Herb(req.body);
    await herb.save();
    res.status(201).json(herb);
});

module.exports = router;
