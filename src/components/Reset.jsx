import React, { useContext } from 'react'
import { CounterContext } from '../contextAPi/CounterContext'

function Reset() {
    const {reset} = useContext(CounterContext);
  return (
    <button className="counter-button counter-button--reset" type="button" onClick={reset}>
      Reset
    </button>
  )
}

export default Reset