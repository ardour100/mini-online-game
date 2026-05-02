import { useState } from 'react'

const SIZE = 15
const EMPTY_BOARD = Array(SIZE * SIZE).fill(null)
const DIRECTIONS = [
  [1, 0],
  [0, 1],
  [1, 1],
  [1, -1],
]

function hasFive(board, row, col, player) {
  return DIRECTIONS.some(([rowStep, colStep]) => {
    let total = 1

    for (const direction of [-1, 1]) {
      let nextRow = row + rowStep * direction
      let nextCol = col + colStep * direction

      while (
        nextRow >= 0 &&
        nextRow < SIZE &&
        nextCol >= 0 &&
        nextCol < SIZE &&
        board[nextRow * SIZE + nextCol] === player
      ) {
        total += 1
        nextRow += rowStep * direction
        nextCol += colStep * direction
      }
    }

    return total >= 5
  })
}

export default function Gomoku() {
  const [board, setBoard] = useState(EMPTY_BOARD)
  const [player, setPlayer] = useState('black')
  const [winner, setWinner] = useState(null)

  function play(index) {
    if (board[index] || winner) {
      return
    }

    const row = Math.floor(index / SIZE)
    const col = index % SIZE
    const nextBoard = [...board]
    nextBoard[index] = player

    setBoard(nextBoard)

    if (hasFive(nextBoard, row, col, player)) {
      setWinner(player)
    } else {
      setPlayer(player === 'black' ? 'white' : 'black')
    }
  }

  function restart() {
    setBoard(EMPTY_BOARD)
    setPlayer('black')
    setWinner(null)
  }

  return (
    <section className="page-panel gomoku-panel" aria-labelledby="gomoku-title">
      <h1 id="gomoku-title">Gomoku</h1>
      <p className="gomoku-status">
        {winner ? `${winner} wins` : `Turn: ${player}`}
      </p>

      <div className="gomoku-board" aria-label="Gomoku board">
        {board.map((cell, index) => (
          <button
            key={index}
            type="button"
            className="gomoku-cell"
            onClick={() => play(index)}
            aria-label={`row ${Math.floor(index / SIZE) + 1}, column ${(index % SIZE) + 1}`}
          >
            {cell && <span className={`gomoku-stone is-${cell}`} />}
          </button>
        ))}
      </div>

      <button type="button" className="gomoku-reset" onClick={restart}>
        Reset
      </button>
    </section>
  )
}
