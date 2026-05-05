const jwt = require('jsonwebtoken');
const { GraphQLError } = require('graphql');

const secret = process.env.JWT_SECRET || 'dev_secret_change_me';
const expiration = process.env.JWT_EXPIRATION || '2h';

function signToken(user) {
  const payload = {
    _id: user._id,
    username: user.username,
    email: user.email,
  };

  return jwt.sign({ data: payload }, secret, { expiresIn: expiration });
}

function authMiddleware({ req }) {
  let token = req.body?.token || req.query?.token || req.headers?.authorization;

  if (req.headers?.authorization) {
    token = token.split(' ').pop().trim();
  }

  if (!token) return req;

  try {
    const { data } = jwt.verify(token, secret, { maxAge: expiration });
    req.user = data;
  } catch (err) {
    // invalid token -> unauthenticated
  }

  return req;
}

function requireAuth(context) {
  if (!context?.user) {
    throw new GraphQLError('You must be logged in to do that.', {
      extensions: { code: 'UNAUTHENTICATED' },
    });
  }
}

module.exports = { signToken, authMiddleware, requireAuth };
