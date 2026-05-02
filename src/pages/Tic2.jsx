import { useState } from 'react'

const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

function emptyBoard() {
  return Array(9).fill(null)
}

function getWinner(board) {
  for (const [a, b, c] of WINNING_LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a]
    }
  }

  return null
}

function getComputerMove(board) {
  const emptyIndexes = board
    .map((cell, index) => (cell === null ? index : null))
    .filter((index) => index !== null)

  return emptyIndexes[Math.floor(Math.random() * emptyIndexes.length)]
}

export default function Tic2({ onWin }) {
  const [board, setBoard] = useState(emptyBoard)
  const [status, setStatus] = useState('Your turn')

  function reset() {
    setBoard(emptyBoard())
    setStatus('Your turn')
  }

  function play(index) {
    if (board[index] || getWinner(board) || status !== 'Your turn') {
      return
    }

    const nextBoard = [...board]
    nextBoard[index] = 'X'

    const playerWinner = getWinner(nextBoard)
    if (playerWinner) {
      setBoard(nextBoard)
      setStatus('You win')
      onWin()
      return
    }

    const computerIndex = getComputerMove(nextBoard)
    if (computerIndex === undefined) {
      setBoard(nextBoard)
      setStatus('Draw')
      return
    }

    nextBoard[computerIndex] = 'O'
    const computerWinner = getWinner(nextBoard)

    setBoard(nextBoard)
    setStatus(computerWinner ? 'Computer wins' : nextBoard.every(Boolean) ? 'Draw' : 'Your turn')
  }

  return (
    <section className="page-panel tictactoe-panel" aria-labelledby="tic2-title">
      <h1 id="tic2-title">Tic2</h1>
      <p className="game-help">You are X. Computer is O.</p>
      <p className="tictactoe-status" aria-live="polite">{status}</p>

      <div className="tictactoe-board" aria-label="Tic2 board">
        {board.map((cell, index) => (
          <button
            key={index}
            type="button"
            className="tictactoe-cell"
            onClick={() => play(index)}
            disabled={cell !== null || status !== 'Your turn'}
            aria-label={cell === null ? `Cell ${index + 1}, empty` : `Cell ${index + 1}, ${cell}`}
          >
            {cell}
          </button>
        ))}
      </div>

      <button type="button" className="tictactoe-reset" onClick={reset}>
        Reset
      </button>
    </section>
  )
}
