import { useCallback, useEffect, useState } from 'react'

export default function Two048() {

    const createInitialBoard = () => {
        const board = new Array(16).fill(0);
        const emptyIndexes = Array.from({ length: 16 }, (_, i) => i);
        const firstPick = Math.floor(Math.random() * emptyIndexes.length);
        const firstIndex = emptyIndexes.splice(firstPick, 1)[0];
        const secondPick = Math.floor(Math.random() * emptyIndexes.length);
        const secondIndex = emptyIndexes.splice(secondPick, 1)[0];

        board[firstIndex] = 2;
        board[secondIndex] = 4;

        return board;
    }
    const [array16, setArray16] = useState(createInitialBoard);

    return (
        <div className="two048-page">
            <h1>2048</h1>
            <p>Coming soon...</p>

            <div className="two048-board">
                {array16?.map((item, index) => {
                    return (
                        <div key={index} className="two048-tile">{item != 0 ? item : null}</div>
                    )
                })}
            </div>
        </div>
    )
}