import { useEffect, useRef, useState } from 'react'
import basketImage from '../../assets/basket.svg'
import './FruitBasket.css'
const COLOURS = ['black', 'red', 'green', 'blue', 'orange']
function FruitBasket() {
  const screenRef = useRef(null)
  const basketXRef = useRef(0)
  const [page, setPage] = useState('start')
  const [score, setScore] = useState(0)
  const [basketX, setBasketX] = useState(0)
  const [fruits, setFruits] = useState([])
  const startGame = () => {
    const width = screenRef.current?.clientWidth || 300
    const startX = (width - 100) / 2
    basketXRef.current = startX
    setBasketX(startX)
    setFruits([])
    setScore(0)
    setPage('play')
  }
  useEffect(() => {
    if (page !== 'play') return undefined
    const moveBasket = (event) => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return
      const width = screenRef.current.clientWidth
      const next = Math.max(0, Math.min(width - 100, basketXRef.current + (event.key === 'ArrowLeft' ? -25 : 25)))
      basketXRef.current = next
      setBasketX(next)
    }
    window.addEventListener('keydown', moveBasket)
    return () => window.removeEventListener('keydown', moveBasket)
  }, [page])

  useEffect(() => {
    if (page !== 'play') return undefined
    const spawn = setInterval(() => {
      const width = screenRef.current.clientWidth
      setFruits((items) => [...items, {
        id: crypto.randomUUID(),
        x: Math.random() * (width - 40),
        y: 0,
        colour: COLOURS[Math.floor(Math.random() * COLOURS.length)],
      }])
    }, 1000)
    const fall = setInterval(() => {
      const screen = screenRef.current
      setFruits((items) => items.flatMap((fruit) => {
        const next = { ...fruit, y: fruit.y + 8 }
        const basketTop = screen.clientHeight - 20 - 62
        const hit = next.x + 40 >= basketXRef.current && next.x <= basketXRef.current + 100 && next.y + 40 >= basketTop
        if (hit && next.colour === 'black') setPage('lose')
        if (hit && next.colour !== 'black') setScore((value) => value + 2 >= 6 ? (setPage('win'), value + 2) : value + 2)
        return hit || next.y > screen.clientHeight ? [] : [next]
      }))
    }, 30)
    return () => {
      clearInterval(spawn)
      clearInterval(fall)
    }
  }, [page])

  if (page === 'win' || page === 'lose') {
    return <main className="page fruit-page"><h1>{page === 'win' ? 'You Win!' : 'You Lose!'}</h1></main>
  }

  if (page === 'play') {
    return (
      <main className="page fruit-page">
        <section className="game-screen" ref={screenRef}>
          <div className="score">Score: {score}</div>
          {fruits.map((fruit) => <div className="fruit" key={fruit.id} style={{ left: fruit.x, top: fruit.y, backgroundColor: fruit.colour }} />)}
          <img className="basket" src={basketImage} alt="Basket" style={{ left: basketX }} />
        </section>
      </main>
    )
  }

  return (
    <main className="page fruit-page">
      <h1 className="fruit-title">Fruit Basket</h1>
      <button className="fruit-button" type="button" onClick={startGame}>Start</button>
    </main>
  )
}

export default FruitBasket
