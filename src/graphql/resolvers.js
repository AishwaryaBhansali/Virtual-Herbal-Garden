const Plant = require('../models/plantModel');

const resolvers = {
    Query: {
        plants: async () => await Plant.find(),
        plant: async (_, { id }) => await Plant.findById(id),
    },
};

module.exports = resolvers;
