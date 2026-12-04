import React, { useContext } from 'react'
import { CounterContext } from '../contextAPi/CounterContext'

function Increment() {
    const {increment} = useContext(CounterContext);
  return (
    <button className="counter-button counter-button--increment" type="button" onClick={increment}>
      <span aria-hidden="true">+</span>
      Increment
    </button>
  )
}

export default Increment