import { useEffect, useState } from 'react'

export default function Two048() {
    const createInitialBoard = () => {
        const board = new Array(16).fill(0)
        const emptyIndexes = Array.from({ length: 16 }, (_, i) => i)
        const firstPick = Math.floor(Math.random() * emptyIndexes.length)
        const firstIndex = emptyIndexes.splice(firstPick, 1)[0]
        const secondPick = Math.floor(Math.random() * emptyIndexes.length)
        const secondIndex = emptyIndexes.splice(secondPick, 1)[0]

        board[firstIndex] = 2
        board[secondIndex] = 4

        return board
    }

    function moveRowLeft(row) {
        const numbers = row.filter((item) => item !== 0)

        for (let i = 0; i < numbers.length - 1; i += 1) {
            if (numbers[i] === numbers[i + 1]) {
                numbers[i] *= 2
                numbers[i + 1] = 0
            }
        }

        const mergedNumbers = numbers.filter((item) => item !== 0)

        while (mergedNumbers.length < 4) {
            mergedNumbers.push(0)
        }

        return mergedNumbers
    }

    function moveRowRight(row) {
        return moveRowLeft([...row].reverse()).reverse()
    }

    function moveBoardByRows(board, moveRow) {
        const nextBoard = []

        for (let i = 0; i < 16; i += 4) {
            const row = board.slice(i, i + 4)
            nextBoard.push(...moveRow(row))
        }

        return nextBoard
    }

    function moveBoardByColumns(board, moveColumn) {
        const nextBoard = [...board]

        for (let col = 0; col < 4; col += 1) {
            const column = [
                board[col],
                board[col + 4],
                board[col + 8],
                board[col + 12],
            ]
            const movedColumn = moveColumn(column)

            nextBoard[col] = movedColumn[0]
            nextBoard[col + 4] = movedColumn[1]
            nextBoard[col + 8] = movedColumn[2]
            nextBoard[col + 12] = movedColumn[3]
        }

        return nextBoard
    }

    function moveBoard(board, direction) {
        if (direction === 'left') {
            return moveBoardByRows(board, moveRowLeft)
        }

        if (direction === 'right') {
            return moveBoardByRows(board, moveRowRight)
        }

        if (direction === 'up') {
            return moveBoardByColumns(board, moveRowLeft)
        }

        if (direction === 'down') {
            return moveBoardByColumns(board, moveRowRight)
        }

        return board
    }

    function boardsAreEqual(firstBoard, secondBoard) {
        return firstBoard.every((item, index) => item === secondBoard[index])
    }

    function addRandomTwo(board) {
        const emptyIndexes = board
            .map((item, index) => (item === 0 ? index : null))
            .filter((index) => index !== null)

        if (emptyIndexes.length === 0) {
            return board
        }

        const randomIndex = emptyIndexes[Math.floor(Math.random() * emptyIndexes.length)]
        const nextBoard = [...board]
        nextBoard[randomIndex] = 2

        return nextBoard
    }

    const [array16, setArray16] = useState(createInitialBoard)

    useEffect(() => {
        function handleKeyDown(event) {
            const directionMap = {
                ArrowLeft: 'left',
                ArrowRight: 'right',
                ArrowUp: 'up',
                ArrowDown: 'down',
            }
            const direction = directionMap[event.key]

            if (!direction) {
                return
            }

            setArray16((currentBoard) => {
                const movedBoard = moveBoard(currentBoard, direction)

                if (boardsAreEqual(currentBoard, movedBoard)) {
                    return currentBoard
                }

                return addRandomTwo(movedBoard)
            })
        }

        window.addEventListener('keydown', handleKeyDown)

        return () => {
            window.removeEventListener('keydown', handleKeyDown)
        }
    }, [])

    return (
        <div className="two048-page">
            <h1>2048</h1>
            <p>Coming soon...</p>

            <div className="two048-board">
                {array16?.map((item, index) => {
                    return (
                        <div key={index} className="two048-tile">{item !== 0 ? item : null}</div>
                    )
                })}
            </div>
        </div>
    )
}
