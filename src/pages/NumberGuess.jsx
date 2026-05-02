import { useState } from 'react'

function randomNumber() {
  return Math.floor(Math.random() * 100) + 1
}

export default function NumberGuess({ onWin }) {
  const [answer, setAnswer] = useState(randomNumber)
  const [guess, setGuess] = useState('')
  const [message, setMessage] = useState('Please guess 1-100')
  const [count, setCount] = useState(0)
  const [isDone, setIsDone] = useState(false)

  function checkGuess(event) {
    event.preventDefault()

    if (isDone) {
      return
    }

    const value = Number(guess)

    if (!Number.isInteger(value) || value < 1 || value > 100) {
      setMessage('Please guess 1-100')
      return
    }

    setCount((currentCount) => currentCount + 1)

    if (value > answer) {
      setMessage('too big')
    } else if (value < answer) {
      setMessage('too small')
    } else {
      // score = 20 - wrongCount
      const wrongCount = count
      const score = Math.max(20 - wrongCount, 0)
      setMessage('correct Score is ' + score)
      setIsDone(true)
      onWin(score)
    }
  }

  function restart() {
    setAnswer(randomNumber())
    setGuess('')
    setMessage('Please guess 1-100')
    setCount(0)
    setIsDone(false)
  }

  return (
    <section className="page-panel numberguess-panel" aria-labelledby="numberguess-title">
      <h1 id="numberguess-title">Please guess 1-100</h1>
      <form className="numberguess-form" onSubmit={checkGuess}>
        <input
          type="number"
          min="1"
          max="100"
          value={guess}
          onChange={(event) => setGuess(event.target.value)}
          aria-label="guess number"
        />
        <button type="submit" disabled={isDone}>Guess</button>
      </form>
      <p className="numberguess-message" aria-live="polite">{message}</p>
      <p>Guess count：{count}</p>
      <button type="button" className="numberguess-reset" onClick={restart}>
        Restart
      </button>
    </section>
  )
}
