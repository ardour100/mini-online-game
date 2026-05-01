import { useState } from 'react'

function randomNumber() {
  return Math.floor(Math.random() * 100) + 1
}

export default function NumberGuess() {
  const [answer, setAnswer] = useState(randomNumber)
  const [guess, setGuess] = useState('')
  const [message, setMessage] = useState('请输入 1-100 的数字')
  const [count, setCount] = useState(0)

  function checkGuess(event) {
    event.preventDefault()

    const value = Number(guess)

    if (!Number.isInteger(value) || value < 1 || value > 100) {
      setMessage('请输入 1-100 的整数')
      return
    }

    setCount((currentCount) => currentCount + 1)

    if (value > answer) {
      setMessage('大了')
    } else if (value < answer) {
      setMessage('小了')
    } else {
      setMessage('正确')
    }
  }

  function restart() {
    setAnswer(randomNumber())
    setGuess('')
    setMessage('请输入 1-100 的数字')
    setCount(0)
  }

  return (
    <section className="page-panel numberguess-panel" aria-labelledby="numberguess-title">
      <h1 id="numberguess-title">猜数字小游戏</h1>
      <form className="numberguess-form" onSubmit={checkGuess}>
        <input
          type="number"
          min="1"
          max="100"
          value={guess}
          onChange={(event) => setGuess(event.target.value)}
          aria-label="猜测数字"
        />
        <button type="submit">猜</button>
      </form>
      <p className="numberguess-message" aria-live="polite">{message}</p>
      <p>已猜次数：{count}</p>
      <button type="button" className="numberguess-reset" onClick={restart}>
        重新开始
      </button>
    </section>
  )
}
