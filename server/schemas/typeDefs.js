const { gql } = require('apollo-server-express');

const typeDefs = gql`
  type User {
    id: ID
    username: String
    email: String
    wins: Int
    losses: Int
  }

  type Auth {
    token: ID!
    user: User!
  }

  type Deck {
    id: ID
    cards: [Card]
    inPlay: [Card]
  }

  type Card {
    id: ID
    order: Int
    suit: String
    name: String
    value: Int
    frontImage: String
  }

  type Query {
    getDeck: [Deck]
    drawCard(order:Int): Card
    me: User
  }

  type Mutation {
    addToInPlay(deckId:ID!, order:Int!): Card
    resetDeck(deckId:ID!): Deck
    addUser(username: String!, email: String!, password: String!): Auth
    login(email: String!, password: String!): Auth
    recordGameResult(result: String!): User
  }
`;

module.exports = typeDefs;
