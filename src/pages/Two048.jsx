import { useCallback, useEffect, useState } from 'react'

export default function Two048() {

    let array16 = new Array(16).fill(0);

    return (
        <div className="two048-page">
            <h1>2048</h1>
            <p>Coming soon...</p>

            <div className="two048-board">
                {array16.map((_, index) => {
                    return (
                        <div key={index} className="two048-tile"></div>
                    )
                })}
            </div>
        </div>
    )
}