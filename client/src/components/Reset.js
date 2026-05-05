import React, { useEffect, useMemo, useRef } from 'react';
import { useMutation } from '@apollo/client';
import ResetBtn from './ResetBtn';
import Auth from '../utils/auth';
import { RECORD_GAME_RESULT } from '../utils/mutations';

// TODO: reduce flashing of components when updating
// TODO: show endscreen or restart if refreshed on end screen

const Reset = ({dealer, player, blackJack}) => {
  const [recordGameResult] = useMutation(RECORD_GAME_RESULT);
  const recordedRef = useRef(false);

  const result = useMemo(() => {
    if (dealer === player) return 'TIE';
    if (blackJack && player === 21) return 'WIN';
    if (player > 21) return 'LOSS';
    if (dealer > 21) return 'WIN';
    if (dealer > player && dealer <= 21) return 'LOSS';
    if (player > dealer && player <= 21) return 'WIN';
    return null;
  }, [dealer, player, blackJack]);

  useEffect(() => {
    if (!result) return;
    if (recordedRef.current) return;
    recordedRef.current = true;
    if (!Auth.loggedIn()) return;
    if (result === 'TIE') return;

    recordGameResult({ variables: { result } }).catch(() => {
      // Non-blocking: game UI should still work if stats call fails
    });
  }, [result, recordGameResult]);

  if (dealer === player) {
    return (
      <div className='resetModal'>
        <div className='resetModalContent'>
          <h2>Tie!</h2>
          <ResetBtn />
        </div>
      </div>
    )
  } else if (blackJack && player === 21) {
    return (
      <div className='resetModal'>
        <div className='resetModalContent'>
          <h2>BlackJack!</h2>
          <ResetBtn />
        </div>
      </div>
    )
  } else if (player > 21) {
    return (
      <div className='resetModal'>
        <div className='resetModalContent'>
          <h2>Dealer Won!</h2>
          <ResetBtn />
        </div>
      </div>
    )
  } else if (dealer > 21) {
    return (
      <div className='resetModal'>
        <div className='resetModalContent'>
          <h2>Player Won!</h2>
          <ResetBtn />
        </div>
      </div>
    )
  } else if (dealer > player && dealer <= 21) {
    return (
      <div className='resetModal'>
        <div className='resetModalContent'>
          <h2>Dealer Won!</h2>
          <ResetBtn />
        </div>
      </div>
    )
  } else if (player > dealer && player <= 21) {
    return (
      <div className='resetModal'>
        <div className='resetModalContent'>
          <h2>Player Won!</h2>
          <ResetBtn />
        </div>
      </div>
    )
  } else {
    return (
      <div>
        Reset Component
      </div>
    )
  }
}

export default Reset