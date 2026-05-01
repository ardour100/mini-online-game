import { useCallback, useEffect, useState } from 'react'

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

function createEmptyBoard() {
  return Array(9).fill(null)
}

function getWinner(board) {
  for (const [first, second, third] of WINNING_LINES) {
    if (
      board[first] !== null &&
      board[first] === board[second] &&
      board[first] === board[third]
    ) {
      return board[first]
    }
  }

  return null
}

export default function TicTacToe({ onWin }) {
  const [board, setBoard] = useState(() => createEmptyBoard())
  const [currentPlayer, setCurrentPlayer] = useState('X')
  const [winner, setWinner] = useState(null)
  const [isDraw, setIsDraw] = useState(false)

  const resetGame = useCallback(() => {
    setBoard(createEmptyBoard())
    setCurrentPlayer('X')
    setWinner(null)
    setIsDraw(false)
  }, [])

  const handleCellClick = useCallback(
    (index) => {
      if (board[index] !== null || winner !== null || isDraw) {
        return
      }

      const nextBoard = [...board]
      nextBoard[index] = currentPlayer

      const nextWinner = getWinner(nextBoard)
      const nextIsDraw = nextWinner === null && nextBoard.every((cell) => cell !== null)

      setBoard(nextBoard)
      setWinner(nextWinner)
      setIsDraw(nextIsDraw)

      if (nextWinner === null && !nextIsDraw) {
        setCurrentPlayer((player) => (player === 'X' ? 'O' : 'X'))
      }
    },
    [board, currentPlayer, isDraw, winner]
  )

  useEffect(() => {
    if (winner === null && !isDraw) {
      return
    }

    window.setTimeout(() => {
      if (winner !== null) {
        alert(`${winner} wins!`)
        onWin()
      } else {
        alert("It's a draw!")
      }

      resetGame()
    }, 0)
  }, [isDraw, onWin, resetGame, winner])

  return (
    <section className="page-panel tictactoe-panel" aria-labelledby="tictactoe-title">
      <h1 id="tictactoe-title">Tic Tac Toe</h1>
      <p id="tictactoe-help" className="game-help">
        Take turns placing X and O. The first player to make three in a row wins.
      </p>

      <p className="tictactoe-status" aria-live="polite">
        Turn: {currentPlayer}
      </p>

      <div className="tictactoe-board" aria-label="Tic Tac Toe board" aria-describedby="tictactoe-help">
        {board.map((cell, index) => (
          <button
            key={index}
            type="button"
            className="tictactoe-cell"
            onClick={() => handleCellClick(index)}
            disabled={cell !== null || winner !== null || isDraw}
            aria-label={cell === null ? `Cell ${index + 1}, empty` : `Cell ${index + 1}, ${cell}`}
          >
            {cell}
          </button>
        ))}
      </div>

      <button type="button" className="tictactoe-reset" onClick={resetGame}>
        Reset
      </button>
    </section>
  )
}
