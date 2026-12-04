import React, { useContext } from "react";
import { CounterContext } from "../contextAPi/CounterContext";

function CounterDisplay() {
  const {count} = useContext(CounterContext);
  return (
    <div className="counter-display" aria-live="polite">
      <span className="counter-label">Current value</span>
      <strong className="counter-value">{count}</strong>
    </div>
  );
}

export default CounterDisplay;
