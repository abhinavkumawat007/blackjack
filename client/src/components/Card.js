import React, { useEffect, useRef } from 'react'
import { QUERY_DRAW_CARD } from '../utils/queries';
import { useQuery } from '@apollo/client';
import { uuid } from '../utils/helpers';

const Card = ({ order,  handLength, setTotal, valueArray, setBlackJack, hasHiddenCard = false, setFirst }) => {
  // Card information is queried based on order number
  const { loading, data, error } = useQuery(QUERY_DRAW_CARD, {
    variables: {order: order}
  });

  const card = data?.drawCard;
  const alt = card?.name + ' of ' + card?.suit;
  const hasPushedValueRef = useRef(false);

  useEffect(() => {
    const adjustTotalForAces = (originalTotal, array) => {
      const aceInstances = array.reduce((inst, el) => (el === 11 ? inst + 1 : inst), 0);
      let newTotal = originalTotal;
      for (let i = 0; i < aceInstances; i++) {
        newTotal = newTotal - 10;
        if (newTotal <= 21) break;
      }
      return newTotal;
    }

    const calculateTotal = async () => {
      if (!hasHiddenCard) {
        let total = await valueArray.reduce((a, b) => a + b, 0);
        if (total > 21 && valueArray.includes(11)) {
          total = await adjustTotalForAces(total, valueArray);
        }
        setTotal(total);
      } else {
        let total = valueArray[1];
        if ((total + valueArray[0]) === 21) {
          total = 21;
          setBlackJack(true);
        }
        if (typeof setFirst === 'function') setFirst(total);
        setTotal(total);
      }
    }

    const flipCards = () => {
      const cardNodeList = document.querySelectorAll(".flip-card");
      if (!hasHiddenCard) {
        for (let node of cardNodeList) {
          node.classList.add('flip');
        }
      } else {
        const listLength = cardNodeList.length;
        for (let i = 1; i < listLength; i ++) {
          cardNodeList[i].classList.add('flip');
        }
      }
    }

    if (data && card && !hasPushedValueRef.current) {
      valueArray.push(card?.value);
      hasPushedValueRef.current = true;
    }

    if (valueArray.length === handLength) {
      calculateTotal();
      flipCards();
    }
  }, [data, card, handLength, valueArray, hasHiddenCard, setTotal, setBlackJack, setFirst])

  if (loading) {
    return (
      <div className="flip-card">
        <div className="card-inner hidden">
        </div>
      </div>
    )
  }

  if (error || !card) {
    return (
      <div className="flip-card">
        <div className="card-inner hidden">
        </div>
      </div>
    )
  }

  return (
    <div className="flip-card">
      <div className="card-content">
        <div className="card-back">
          <img
            src="/images/backImage.jpg"
            alt="Back of Card"
            key={uuid()}>
          </img>
        </div>
        <div className="card-front">
          <img 
            src={card.frontImage} 
            alt={alt} 
            key={card.id}>
          </img>
        </div>
      </div>
    </div>
  )
}

export default Card