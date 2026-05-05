import React from 'react'
import { Link } from 'react-router-dom'
import { useQuery } from '@apollo/client';
import { QUERY_ME } from '../utils/queries';
import Auth from '../utils/auth';

const Nav = ({ dealerTotal }) => {
  const { data } = useQuery(QUERY_ME, { skip: !Auth.loggedIn() });
  const me = data?.me;

  return (
    <nav>
      <Link 
        to='/'>
        <button id='home' className='gameBtn'>
          Home
        </button>
      </Link>
      
      {Auth.loggedIn() && me ? (
        <button className="total" style={{ paddingLeft: '2.25rem', paddingRight: '2.25rem' }}>
          W {me.wins ?? 0} / L {me.losses ?? 0}
        </button>
      ) : null}

      <button className='total'>{dealerTotal}</button>

    <Link 
      to='/rules'>
        <button className='gameBtn'>
          Rules
        </button>
    </Link>
  </nav>
  )
}

export default Nav