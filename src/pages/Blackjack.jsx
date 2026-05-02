import { useState } from 'react'

function drawCard() {
  return Math.floor(Math.random() * 11) + 1
}

export default function Blackjack() {
  const [cards, setCards] = useState([])
  const [status, setStatus] = useState('Draw or hold')

  const total = cards.reduce((sum, card) => sum + card, 0)

  function draw() {
    if (status !== 'Draw or hold') {
      return
    }

    const nextCards = [...cards, drawCard()]
    const nextTotal = nextCards.reduce((sum, card) => sum + card, 0)

    setCards(nextCards)

    if (nextTotal > 21) {
      setStatus('Bust')
      alert('Game Over')
    }
  }

  function hold() {
    if (status !== 'Draw or hold') {
      return
    }

    const computer = Math.floor(Math.random() * 7) + 15

    if (total > computer || total > 17) {
      setStatus(`You Win. Computer: ${computer}`)
    } else {
      setStatus(`You Lose. Computer: ${computer}`)
    }
  }

  function reset() {
    setCards([])
    setStatus('Draw or hold')
  }

  return (
    <section className="page-panel" aria-labelledby="blackjack-title">
      <h1 id="blackjack-title">Blackjack Lite</h1>
      <p>Cards: {cards.join(', ') || 'None'}</p>
      <p>Total: {total}</p>
      <p>{status}</p>
      <button type="button" onClick={draw}>Draw</button>
      <button type="button" onClick={hold}>Hold</button>
      <button type="button" onClick={reset}>Reset</button>
    </section>
  )
}
