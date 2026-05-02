import { useEffect, useState } from 'react'

const SIZE = 5
const START = [12]
const MOVES = {
  ArrowUp: -SIZE,
  ArrowDown: SIZE,
  ArrowLeft: -1,
  ArrowRight: 1,
}

function newFood(snake) {
  const empty = Array.from({ length: SIZE * SIZE }, (_, index) => index).filter(
    (index) => !snake.includes(index)
  )

  return empty[Math.floor(Math.random() * empty.length)]
}

function hitWall(head, next, move) {
  return (
    next < 0 ||
    next >= SIZE * SIZE ||
    (move === -1 && head % SIZE === 0) ||
    (move === 1 && head % SIZE === SIZE - 1)
  )
}

export default function Snake({ onWin }) {
  const [snake, setSnake] = useState(START)
  const [food, setFood] = useState(() => newFood(START))
  const [status, setStatus] = useState('Use arrow keys or buttons')

  function reset() {
    setSnake(START)
    setFood(newFood(START))
    setStatus('Use arrow keys or buttons')
  }

  function moveSnake(move) {
    if (status === 'You win' || status === 'Game over') {
      return
    }

    const head = snake[0]
    const next = head + move
    const grows = next === food
    const nextSnake = [next, ...snake]

    if (hitWall(head, next, move) || snake.includes(next)) {
      setStatus('Game over')
      return
    }

    if (!grows) {
      nextSnake.pop()
    }

    setSnake(nextSnake)

    if (nextSnake.length > 10) {
      setStatus('You win')
      onWin()
    } else {
      setFood(grows ? newFood(nextSnake) : food)
      setStatus('Keep going')
    }
  }

  useEffect(() => {
    function handleKeyDown(event) {
      if (MOVES[event.key]) {
        event.preventDefault()
        moveSnake(MOVES[event.key])
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  })

  return (
    <section className="page-panel snake-panel" aria-labelledby="snake-title">
      <h1 id="snake-title">Snake</h1>
      <p className="snake-status" aria-live="polite">{status}</p>

      <div className="snake-board" aria-label="Snake board">
        {Array.from({ length: SIZE * SIZE }, (_, index) => (
          <div
            key={index}
            className={[
              'snake-cell',
              snake.includes(index) ? 'is-snake' : '',
              food === index ? 'is-food' : '',
            ].join(' ')}
          />
        ))}
      </div>

      <div className="snake-controls">
        <button type="button" onClick={() => moveSnake(MOVES.ArrowUp)}>Up</button>
        <div>
          <button type="button" onClick={() => moveSnake(MOVES.ArrowLeft)}>Left</button>
          <button type="button" onClick={() => moveSnake(MOVES.ArrowDown)}>Down</button>
          <button type="button" onClick={() => moveSnake(MOVES.ArrowRight)}>Right</button>
        </div>
      </div>

      <button type="button" className="snake-reset" onClick={reset}>Reset</button>
    </section>
  )
}
