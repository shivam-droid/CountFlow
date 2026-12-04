import React, { useContext } from 'react'
import { CounterContext } from '../contextAPi/CounterContext'

function Decrement() {
    const {decrement} = useContext(CounterContext);
  return (
    <button className="counter-button counter-button--decrement" type="button" onClick={decrement}>
      <span aria-hidden="true">−</span>
      Decrement
    </button>
  )
}

export default Decrement