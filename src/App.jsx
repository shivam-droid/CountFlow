import './App.css'
import CounterDisplay from './components/CounterDisplay.jsx'
import Increment from './components/Increment'
import Decrement from './components/Decrement'
import Reset from './components/Reset'

function App() {
  return (
    <main className="counter-app">
      <section className="counter-card" aria-labelledby="counter-title">
        <div className="counter-heading">
          <span className="counter-eyebrow">Context API</span>
          <h1 id="counter-title">Counter</h1>
        </div>

        <CounterDisplay />

        <div className="counter-controls" aria-label="Counter controls">
          <Decrement />
          <Reset />
          <Increment />
        </div>
      </section>
    </main>
  )
}

export default App
