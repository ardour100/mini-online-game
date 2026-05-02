import { useEffect, useState } from 'react'

function makeQuestion() {
  const left = Math.floor(Math.random() * 20) + 1
  const right = Math.floor(Math.random() * 20) + 1
  const operators = ['+', '-', '*']
  const operator = operators[Math.floor(Math.random() * operators.length)]
  let answer = left * right

  if (operator === '+') {
    answer = left + right
  }

  if (operator === '-') {
    answer = left - right
  }

  return { text: `${left} ${operator} ${right} = ?`, answer }
}

export default function MathSpeed({ onWin }) {
  const [question, setQuestion] = useState(makeQuestion)
  const [input, setInput] = useState('')
  const [streak, setStreak] = useState(0)
  const [time, setTime] = useState(3)
  const [status, setStatus] = useState('Answer within 3 seconds')

  function reset() {
    setQuestion(makeQuestion())
    setInput('')
    setStreak(0)
    setTime(3)
    setStatus('Answer within 3 seconds')
  }

  function fail(message) {
    setStatus(message)
    setTime(0)
  }

  function submit(event) {
    event.preventDefault()

    if (status === 'You win' || status === 'You lose') {
      return
    }

    if (Number(input) !== question.answer) {
      fail('You lose')
      return
    }

    if (streak + 1 === 2) {
      setStreak(2)
      setStatus('You win')
      setTime(0)
      onWin()
      return
    }

    setStreak(streak + 1)
    setQuestion(makeQuestion())
    setInput('')
    setTime(3)
    setStatus('Correct. Next question')
  }

  useEffect(() => {
    if (status === 'You win' || status === 'You lose') {
      return
    }

    const timer = window.setTimeout(() => {
      setTime((currentTime) => {
        if (currentTime === 1) {
          setStatus('You lose')
        }

        return currentTime - 1
      })
    }, 1000)
    return () => window.clearTimeout(timer)
  }, [status, time])

  return (
    <section className="page-panel mathspeed-panel" aria-labelledby="mathspeed-title">
      <h1 id="mathspeed-title">Math Speed Test</h1>
      <p className="mathspeed-status" aria-live="polite">{status}</p>
      <p>Time: {time}</p>
      <p>Streak: {streak}/2</p>
      <p className="mathspeed-question">{question.text}</p>

      <form className="mathspeed-form" onSubmit={submit}>
        <input
          type="number"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          disabled={status === 'You win' || status === 'You lose'}
          aria-label="Answer"
        />
        <button type="submit" disabled={status === 'You win' || status === 'You lose'}>
          Submit
        </button>
      </form>

      <button type="button" className="mathspeed-reset" onClick={reset}>
        Reset
      </button>
    </section>
  )
}
