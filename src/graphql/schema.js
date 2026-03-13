const { gql } = require('apollo-server-express');

const typeDefs = gql`
    type Plant {
        id: ID!
        name: String!
        botanicalName: String
        habitat: String
        medicinalUses: [String]
        image: String
    }

    type Query {
        plants: [Plant]
        plant(id: ID!): Plant
    }
`;

module.exports = typeDefs;
