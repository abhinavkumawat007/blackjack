const { Deck, Card, User } = require('../models');
const { signToken, requireAuth } = require('../utils/auth');
const { GraphQLError } = require('graphql');

const resolvers = {
  Query: {
    getDeck: async () => {
      const deck = await Deck.find().populate('cards').populate('inPlay');
      return deck;
    },
    drawCard: async (_, { order }) => {
      return await Card.findOne({ order: order });
    },
    me: async (_, __, context) => {
      requireAuth(context);
      return await User.findById(context.user._id).select('-password');
    }
  },

  Mutation: {
    addToInPlay: async (_, { deckId, order }) => {
      const card = await Card.findOne({ order: order });
      await Deck.findByIdAndUpdate(deckId, { $pull: { cards: card._id } });
      await Deck.findByIdAndUpdate(deckId, { $push: { inPlay: card._id } });
      return card;
    },
    resetDeck: async (_, { deckId }) => {
      const { inPlay } = await Deck.findByIdAndUpdate(deckId, { $set: {inPlay: []} });
      const deck = await Deck.findByIdAndUpdate(deckId, { $push: {cards: {$each: inPlay} }}, { new: true });
      return deck.populate('cards');
    },
    addUser: async (_, { username, email, password }) => {
      const user = await User.create({ username, email, password });
      const token = signToken(user);
      return { token, user };
    },
    login: async (_, { email, password }) => {
      const user = await User.findOne({ email });
      if (!user) {
        throw new GraphQLError('Incorrect credentials.', {
          extensions: { code: 'BAD_USER_INPUT' },
        });
      }

      const correctPw = await user.isCorrectPassword(password);
      if (!correctPw) {
        throw new GraphQLError('Incorrect credentials.', {
          extensions: { code: 'BAD_USER_INPUT' },
        });
      }

      const token = signToken(user);
      return { token, user };
    },
    recordGameResult: async (_, { result }, context) => {
      requireAuth(context);
      const normalized = String(result || '').trim().toUpperCase();

      let update = null;
      if (normalized === 'WIN') update = { $inc: { wins: 1 } };
      if (normalized === 'LOSS') update = { $inc: { losses: 1 } };
      if (!update) {
        return await User.findById(context.user._id).select('-password');
      }

      return await User.findByIdAndUpdate(context.user._id, update, {
        new: true,
        runValidators: true,
      }).select('-password');
    }
  }
};

module.exports = resolvers;
