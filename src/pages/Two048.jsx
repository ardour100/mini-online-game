import { useCallback, useEffect, useState } from 'react'

export default function Two048() {

    const [array16, setArray16] = useState([0, 2, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0]);

    return (
        <div className="two048-page">
            <h1>2048</h1>
            <p>Coming soon...</p>

            <div className="two048-board">
                {array16.map((item, index) => {
                    return (
                        <div key={index} className="two048-tile">{item != 0 ? item : null}</div>
                    )
                })}
            </div>
        </div>
    )
}