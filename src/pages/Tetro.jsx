import { useCallback, useEffect, useMemo, useState } from 'react'

const BOARD_WIDTH = 10
const BOARD_HEIGHT = 12
const WINNING_GREEN_ROWS = 5
const SAFE_PLAY_ROWS = 8
const SHAPES = [
  [
    [0, 0],
    [0, 1],
    [1, 0],
    [1, 1],
  ],
  [
    [0, 0],
    [1, 0],
  ],
  [[0, 0]],
]

function createEmptyBoard() {
  return Array.from({ length: BOARD_HEIGHT }, () => Array(BOARD_WIDTH).fill(null))
}

function getRandomShape() {
  return SHAPES[Math.floor(Math.random() * SHAPES.length)]
}

function getPieceCells(piece) {
  return piece.shape.map(([rowOffset, columnOffset]) => ({
    row: piece.row + rowOffset,
    column: piece.column + columnOffset,
  }))
}

function canPlacePiece(board, piece) {
  return getPieceCells(piece).every(
    ({ row, column }) =>
      row >= 0 &&
      row < BOARD_HEIGHT &&
      column >= 0 &&
      column < BOARD_WIDTH &&
      board[row][column] === null
  )
}

function createSpawnPiece() {
  return {
    row: 0,
    column: 0,
    shape: getRandomShape(),
  }
}

function countGreenRows(board) {
  return board.filter((row) => row.every((cell) => cell === 'green')).length
}

function paintCompletedRows(board) {
  return board.map((row) =>
    row.every((cell) => cell !== null) ? row.map(() => 'green') : row
  )
}

function lockPiece(board, piece) {
  const nextBoard = board.map((row) => [...row])

  getPieceCells(piece).forEach(({ row, column }) => {
    nextBoard[row][column] = 'filled'
  })

  return paintCompletedRows(nextBoard)
}

function isAboveSafePlayArea(row) {
  return row < BOARD_HEIGHT - SAFE_PLAY_ROWS
}

function getCellTone(board, currentPiece, rowIndex, columnIndex) {
  const isActiveCell =
    currentPiece !== null &&
    getPieceCells(currentPiece).some(
      (cell) => cell.row === rowIndex && cell.column === columnIndex
    )

  if (isActiveCell) {
    return 'active'
  }

  return board[rowIndex][columnIndex]
}

export default function Tetro({ onWin }) {
  const [board, setBoard] = useState(() => createEmptyBoard())
  const [currentPiece, setCurrentPiece] = useState(null)
  const [isBoardActive, setIsBoardActive] = useState(false)
  const [isFinished, setIsFinished] = useState(false)

  const resetGame = useCallback(() => {
    setBoard(createEmptyBoard())
    setCurrentPiece(null)
    setIsBoardActive(false)
    setIsFinished(false)
  }, [])

  const finishGame = useCallback(
    (didWin) => {
      setIsFinished(true)
      setIsBoardActive(false)
      setCurrentPiece(null)

      window.setTimeout(() => {
        alert(didWin ? 'Congrats!' : 'Failed')
        if (didWin) {
          onWin()
        }
        resetGame()
      }, 0)
    },
    [onWin, resetGame]
  )

  const spawnPiece = useCallback(
    (nextBoard) => {
      const nextPiece = createSpawnPiece()

      if (!canPlacePiece(nextBoard, nextPiece)) {
        finishGame(false)
        return
      }

      setCurrentPiece(nextPiece)
    },
    [finishGame]
  )

  const activateBoard = useCallback(() => {
    if (isBoardActive || isFinished) {
      return
    }

    setIsBoardActive(true)
    spawnPiece(board)
  }, [board, isBoardActive, isFinished, spawnPiece])

  const moveHorizontal = useCallback(
    (direction) => {
      if (!isBoardActive || currentPiece === null || isFinished) {
        return
      }

      const nextPiece = {
        ...currentPiece,
        column: currentPiece.column + direction,
      }

      if (canPlacePiece(board, nextPiece)) {
        setCurrentPiece(nextPiece)
      }
    },
    [board, currentPiece, isBoardActive, isFinished]
  )

  const stepDown = useCallback(() => {
    if (!isBoardActive || currentPiece === null || isFinished) {
      return
    }

    const candidatePiece = {
      ...currentPiece,
      row: currentPiece.row + 1,
    }

    if (canPlacePiece(board, candidatePiece)) {
      setCurrentPiece(candidatePiece)
      return
    }

    const nextBoard = lockPiece(board, currentPiece)
    const lockedCells = getPieceCells(currentPiece)
    const greenRowCount = countGreenRows(nextBoard)

    setBoard(nextBoard)

    if (greenRowCount >= WINNING_GREEN_ROWS) {
      finishGame(true)
      return
    }

    if (lockedCells.some((cell) => isAboveSafePlayArea(cell.row))) {
      finishGame(false)
      return
    }

    spawnPiece(nextBoard)
  }, [board, currentPiece, finishGame, isBoardActive, isFinished, spawnPiece])

  useEffect(() => {
    if (!isBoardActive || currentPiece === null || isFinished) {
      return
    }

    const timerId = window.setInterval(() => {
      stepDown()
    }, 200)

    return () => window.clearInterval(timerId)
  }, [currentPiece, isBoardActive, isFinished, stepDown])

  const handleKeyDown = useCallback(
    (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        moveHorizontal(-1)
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault()
        moveHorizontal(1)
      }
    },
    [moveHorizontal]
  )

  const renderedRows = useMemo(
    () =>
      board.map((row, rowIndex) =>
        row.map((cell, columnIndex) => getCellTone(board, currentPiece, rowIndex, columnIndex))
      ),
    [board, currentPiece]
  )

  return (
    <section className="page-panel tetro-panel" aria-label="Tetro game">
      <p id="tetro-help" className="game-help">
        Press Start, then use the arrow keys or the buttons to move pieces left and right.
      </p>

      <div
        className="tetro-board"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onClick={(event) => {
          event.currentTarget.focus()
          activateBoard()
        }}
        aria-label="Tetro board"
        aria-describedby="tetro-help"
      >
        {renderedRows.flatMap((row, rowIndex) =>
          row.map((cell, columnIndex) => (
            <div
              key={`${rowIndex}-${columnIndex}`}
              className={`tetro-cell${cell ? ` is-${cell}` : ''}`}
            />
          ))
        )}
      </div>

      <div className="tetro-controls">
        <button type="button" className="tetro-reset" onClick={activateBoard}>
          Start
        </button>
        <button type="button" className="tetro-reset" onClick={() => moveHorizontal(-1)}>
          Left
        </button>
        <button type="button" className="tetro-reset" onClick={() => moveHorizontal(1)}>
          Right
        </button>
        <button type="button" className="tetro-reset" onClick={resetGame}>
          Reset
        </button>
      </div>
    </section>
  )
}
