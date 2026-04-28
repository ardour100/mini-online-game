import { useCallback, useEffect, useState } from 'react'

const GRID_SIZE = 3
const SOLVED_GRID = [1, 2, 3, 4, 5, 6, 7, 8, null]

function isSolved(grid) {
  return grid.every((value, index) => value === SOLVED_GRID[index])
}

function countInversions(grid) {
  const numbers = grid.filter((value) => value !== null)
  let inversions = 0

  for (let index = 0; index < numbers.length; index += 1) {
    for (let compareIndex = index + 1; compareIndex < numbers.length; compareIndex += 1) {
      if (numbers[index] > numbers[compareIndex]) {
        inversions += 1
      }
    }
  }

  return inversions
}

function isSolvable(grid) {
  return countInversions(grid) % 2 === 0
}

function shuffleGrid() {
  const nextGrid = [...SOLVED_GRID]

  do {
    for (let index = nextGrid.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1))
      ;[nextGrid[index], nextGrid[swapIndex]] = [nextGrid[swapIndex], nextGrid[index]]
    }
  } while (isSolved(nextGrid) || !isSolvable(nextGrid))

  return nextGrid
}

function getRow(index) {
  return Math.floor(index / GRID_SIZE)
}

function getColumn(index) {
  return index % GRID_SIZE
}

function isAdjacent(index, emptyIndex) {
  const rowDistance = Math.abs(getRow(index) - getRow(emptyIndex))
  const columnDistance = Math.abs(getColumn(index) - getColumn(emptyIndex))
  return rowDistance + columnDistance === 1
}

function getNextGrid(grid, tileIndex) {
  const emptyIndex = grid.indexOf(null)

  if (!isAdjacent(tileIndex, emptyIndex)) {
    return grid
  }

  const nextGrid = [...grid]
  ;[nextGrid[tileIndex], nextGrid[emptyIndex]] = [nextGrid[emptyIndex], nextGrid[tileIndex]]
  return nextGrid
}

function getKeyboardMoveIndex(grid, key) {
  const emptyIndex = grid.indexOf(null)

  switch (key) {
    case 'ArrowDown':
      return emptyIndex - GRID_SIZE
    case 'ArrowUp':
      return emptyIndex + GRID_SIZE
    case 'ArrowLeft':
      return emptyIndex + 1
    case 'ArrowRight':
      return emptyIndex - 1
    default:
      return null
  }
}

export default function Slido({ onWin }) {
  const [grid, setGrid] = useState([])
  const [moveCount, setMoveCount] = useState(0)
  const [gameStarted, setGameStarted] = useState(false)
  const [gameWon, setGameWon] = useState(false)

  const startNewGame = useCallback(() => {
    setGrid(shuffleGrid())
    setMoveCount(0)
    setGameStarted(true)
    setGameWon(false)
  }, [])

  const moveTile = useCallback((tileIndex) => {
    setGrid((currentGrid) => {
      const nextGrid = getNextGrid(currentGrid, tileIndex)

      if (nextGrid === currentGrid) {
        return currentGrid
      }

      setMoveCount((currentMoveCount) => currentMoveCount + 1)
      return nextGrid
    })
  }, [])

  const solveGame = useCallback(() => {
    setGrid(SOLVED_GRID)
  }, [])

  const handleKeyDown = useCallback(
    (event) => {
      const tileIndex = getKeyboardMoveIndex(grid, event.key)

      if (tileIndex === null) {
        return
      }

      if (tileIndex < 0 || tileIndex >= grid.length) {
        return
      }

      event.preventDefault()
      moveTile(tileIndex)
    },
    [grid, moveTile]
  )

  useEffect(() => {
    startNewGame()
  }, [startNewGame])

  useEffect(() => {
    if (!gameStarted || gameWon || grid.length === 0 || !isSolved(grid)) {
      return
    }

    setGameWon(true)

    window.setTimeout(() => {
      alert('Correct!')
      onWin()
      startNewGame()
    }, 0)
  }, [gameStarted, gameWon, grid, onWin, startNewGame])

  return (
    <section className="page-panel slido-panel" aria-label="Slido game">
      <div
        className="slido-board"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onClick={(event) => event.currentTarget.focus()}
        aria-label="Sliding puzzle grid"
      >
        {grid.map((value, index) => (
          <button
            key={`${value ?? 'empty'}-${index}`}
            type="button"
            className={`slido-tile${value === null ? ' is-empty' : ''}`}
            onClick={() => moveTile(index)}
            aria-label={value === null ? 'Empty tile' : `Tile ${value}`}
          >
            {value}
          </button>
        ))}
      </div>

      <div className="slido-controls">
        <button
          type="button"
          className="slido-button"
          onClick={solveGame}
          disabled={isSolved(grid)}
        >
          Solve
        </button>
        <button
          type="button"
          className="slido-button"
          onClick={startNewGame}
          disabled={moveCount === 0}
        >
          Reset
        </button>
      </div>
    </section>
  )
}
