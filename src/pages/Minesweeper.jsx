import { useEffect, useState } from 'react'

const SIZE = 5
const MINE_COUNT = 3
const WIN_REVEALS = 4

function createMines() {
  const mines = []

  while (mines.length < MINE_COUNT) {
    const index = Math.floor(Math.random() * SIZE * SIZE)

    if (!mines.includes(index)) {
      mines.push(index)
    }
  }

  return mines
}

export default function Minesweeper() {
  const [mines, setMines] = useState(createMines)
  const [revealed, setRevealed] = useState([])
  const [status, setStatus] = useState('Find the safe squares')

  function reset() {
    setMines(createMines())
    setRevealed([])
    setStatus('Find the safe squares')
  }

  function reveal(index) {
    if (status === 'Boom!' || status === 'Cleared!' || revealed.includes(index)) {
      return
    }

    if (mines.includes(index)) {
      setRevealed(Array.from({ length: SIZE * SIZE }, (_, cellIndex) => cellIndex))
      setStatus('Boom!')
      return
    }

    const nextRevealed = [...revealed, index]
    setRevealed(nextRevealed)

    if (nextRevealed.length === WIN_REVEALS) {
      setStatus('Cleared!')
    }
  }

  useEffect(() => {
    if (status === 'Boom!' || status === 'Cleared!') {
      window.alert(status)
    }
  }, [status])

  return (
    <section className="page-panel mines-panel" aria-labelledby="mines-title">
      <h1 id="mines-title">Minesweeper</h1>
      <p className="mines-status" aria-live="polite">{status}</p>
      <p>Safe cells: {revealed.filter((index) => !mines.includes(index)).length}/{WIN_REVEALS}</p>

      <div className="mines-board" aria-label="Minesweeper board">
        {Array.from({ length: SIZE * SIZE }, (_, index) => {
          const isRevealed = revealed.includes(index)
          const isMine = mines.includes(index)

          return (
            <button
              key={index}
              type="button"
              className={`mines-cell${isRevealed ? ' is-revealed' : ''}`}
              onClick={() => reveal(index)}
              aria-label={`Cell ${index + 1}`}
            >
              {isRevealed && isMine ? '*' : ''}
            </button>
          )
        })}
      </div>

      <button type="button" className="mines-reset" onClick={reset}>
        Reset
      </button>
    </section>
  )
}
