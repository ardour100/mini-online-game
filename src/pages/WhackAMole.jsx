import { useEffect, useState } from 'react'

function randomCell() {
  return Math.floor(Math.random() * 9)
}

export default function WhackAMole() {
  const [target, setTarget] = useState(randomCell)
  const [hits, setHits] = useState(0)
  const [status, setStatus] = useState('Hit the red square')

  function reset() {
    setTarget(randomCell())
    setHits(0)
    setStatus('Hit the red square')
  }

  function whack(index) {
    if (status === 'You win' || status === 'Missed!') {
      return
    }

    if (index !== target) {
      setStatus('Missed!')
      return
    }

    if (hits + 1 === 10) {
      setHits(10)
      setStatus('You win')
      return
    }

    setHits(hits + 1)
    setTarget(randomCell())
  }

  useEffect(() => {
    if (status === 'You win' || status === 'Missed!') {
      return
    }

    const timer = window.setTimeout(() => setStatus('Missed!'), 8000)
    return () => window.clearTimeout(timer)
  }, [status, target])

  return (
    <section className="page-panel mole-panel" aria-labelledby="mole-title">
      <h1 id="mole-title">Whack-a-Mole</h1>
      <p className="mole-status" aria-live="polite">{status}</p>
      <p>Hits: {hits}/10</p>

      <div className="mole-board" aria-label="Whack-a-Mole board">
        {Array.from({ length: 9 }, (_, index) => (
          <button
            key={index}
            type="button"
            className={`mole-cell${target === index ? ' is-target' : ''}`}
            onClick={() => whack(index)}
            disabled={status === 'You win' || status === 'Missed!'}
            aria-label={target === index ? 'Red square' : 'Empty square'}
          />
        ))}
      </div>

      <button type="button" className="mole-reset" onClick={reset}>
        Reset
      </button>
    </section>
  )
}
