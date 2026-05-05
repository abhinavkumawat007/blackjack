import React from 'react'
import './Home.css';
import { Link } from 'react-router-dom'
import { useGameContext } from '../../utils/GameContext';
import Auth from '../../utils/auth';

const Home = () => {
  const { gameState, startGameState } = useGameContext();

  return (
    <>
      <section id='homeSection'>
        <div id='homeContent'>
          <h1>Black<span>Jack</span></h1>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
            {Auth.loggedIn() ? (
              <button onClick={() => Auth.logout()}>Logout</button>
            ) : (
              <>
                <Link to="/login">
                  <button>Login</button>
                </Link>
                <Link to="/signup">
                  <button>Sign up</button>
                </Link>
              </>
            )}
          </div>
          <Link 
            to='/game'
            >
            {gameState ? 
              <button>Continue</button>
            : <button onClick={() => startGameState()}>Play</button>}
          </Link>
          <Link
            to='/rules'>
            <button>Rules</button>
          </Link>
        </div>
      </section>
    </>
  )
}

export default Home;