import { gql } from '@apollo/client';

export const LOGIN = gql`
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      token
      user {
        id
        username
        email
      }
    }
  }
`;

export const ADD_USER = gql`
  mutation AddUser($username: String!, $email: String!, $password: String!) {
    addUser(username: $username, email: $email, password: $password) {
      token
      user {
        id
        username
        email
        wins
        losses
      }
    }
  }
`;

export const RECORD_GAME_RESULT = gql`
  mutation RecordGameResult($result: String!) {
    recordGameResult(result: $result) {
      id
      wins
      losses
    }
  }
`;

export const ADD_TO_IN_PLAY = gql`
  mutation AddToInPlay($deckId: ID!, $order: Int!) {
    addToInPlay(deckId: $deckId, order: $order) {
      id
      order
      suit
      name
      value
      frontImage
    }
  }
`;

export const RESET_DECK = gql`
  mutation ResetDeck($deckId: ID!) {
    resetDeck(deckId: $deckId) {
      id
      cards {
        order
      }
    }
  }
`;