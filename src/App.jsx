import { useEffect, useRef, useState } from 'react'
import { NavLink, Navigate, Route, Routes } from 'react-router-dom'
import heroImg from './assets/hero.png'
import Blackjack from './pages/Blackjack.jsx'
import Blanko from './pages/Blanko.jsx'
import CurrencyConverter from './pages/CurrencyConverter.jsx'
import Gomoku from './pages/Gomoku.jsx'
import MathSpeed from './pages/MathSpeed.jsx'
import Minesweeper from './pages/Minesweeper.jsx'
import NumberGuess from './pages/NumberGuess.jsx'
import Slido from './pages/Slido.jsx'
import Snake from './pages/Snake.jsx'
import Tetro from './pages/Tetro.jsx'
import Tic2 from './pages/Tic2.jsx'
import TicTacToe from './pages/TicTacToe.jsx'
import Two048 from './pages/Two048.jsx'
import WhackAMole from './pages/WhackAMole.jsx'
import Fruit1 from './pages/Fruit1.jsx'
import './App.css'

const NAV_ITEMS = [
  { label: 'Home', shortLabel: 'H', path: '/' },
  { label: 'Blanko', shortLabel: 'B', path: '/blanko' },
  { label: 'Fruit1', shortLabel: 'F1', path: '/fruit1' },
  { label: 'Slido', shortLabel: 'S', path: '/slido' },
  { label: 'Tetro', shortLabel: 'T', path: '/tetro' },
  { label: 'Tic', shortLabel: 'TTT', path: '/tic-tac-toe' },
  { label: 'Tic2', shortLabel: 'T2', path: '/tic2' },
  { label: '2048', shortLabel: '2', path: '/2048' },
  { label: 'FX', shortLabel: 'FX', path: '/converter' },
  { label: 'Guess', shortLabel: 'G', path: '/guess' },
  { label: 'Gomoku', shortLabel: 'Go', path: '/gomoku' },
  { label: 'Snake', shortLabel: 'Sn', path: '/snake' },
  { label: 'Math', shortLabel: 'M', path: '/math-speed' },
  { label: 'Mole', shortLabel: 'Mo', path: '/mole' },
  { label: 'Mines', shortLabel: 'Mi', path: '/mines' },
  { label: 'Blackjack', shortLabel: 'BJ', path: '/blackjack' },
]

const SCORE_STORAGE_KEY = 'mini-online-game-games-won'
const SCORE_URL = 'https://cgi.cse.unsw.edu.au/~cs6080/raw/data/info.json'

function readStoredWins() {
  const storedWins = window.localStorage.getItem(SCORE_STORAGE_KEY)

  if (storedWins === null) {
    return null
  }

  const parsedWins = Number(storedWins)
  return Number.isFinite(parsedWins) ? parsedWins : null
}

function Dashboard({ wins, isLoading, onReset }) {
  return (
    <section className="page-panel dashboard-panel" aria-labelledby="dashboard-title">
      <p id="dashboard-title" className="dashboard-message">
        Please choose an option from the navbar.
      </p>
      <p className="dashboard-score">
        Games won: {wins ?? '...'}{' '}
        <button
          type="button"
          className="dashboard-reset"
          onClick={onReset}
          disabled={isLoading}
        >
          (reset)
        </button>
      </p>
    </section>
  )
}

function App() {
  const [wins, setWins] = useState(() => readStoredWins())
  const [isLoading, setIsLoading] = useState(() => readStoredWins() === null)
  const hasInitialized = useRef(false)

  async function loadScore() {
    setIsLoading(true)

    try {
      const response = await fetch(SCORE_URL)
      const data = await response.json()
      const nextWins = Number(data.score)
      const safeWins = Number.isFinite(nextWins) ? nextWins : 0

      window.localStorage.setItem(SCORE_STORAGE_KEY, String(safeWins))
      setWins(safeWins)
    } catch {
      window.localStorage.setItem(SCORE_STORAGE_KEY, '0')
      setWins(0)
    } finally {
      setIsLoading(false)
    }
  }

  function incrementWins() {
    setWins((currentWins) => {
      const nextWins = (currentWins ?? 0) + 1
      window.localStorage.setItem(SCORE_STORAGE_KEY, String(nextWins))
      return nextWins
    })
  }

  function addScore(score) {
    setWins((currentWins) => {
      const nextWins = (currentWins ?? 0) + score
      window.localStorage.setItem(SCORE_STORAGE_KEY, String(nextWins))
      return nextWins
    })
  }

  useEffect(() => {
    if (wins !== null || hasInitialized.current) {
      return
    }

    hasInitialized.current = true
    void loadScore()
  }, [wins])

  return (
    <div className="app-shell">
      <header className="site-header">
        <NavLink to="/" className="site-logo-link" aria-label="Go to Home page">
          <img src={heroImg} alt="Site logo" className="site-logo" />
        </NavLink>

        <nav className="site-nav" aria-label="Primary navigation">
          {NAV_ITEMS.map((item, index) => (
            <span key={item.path} className="site-nav-item">
              <NavLink
                to={item.path}
                className={({ isActive }) => (isActive ? 'is-active' : '')}
                end={item.path === '/'}
              >
                <span className="nav-label-full">{item.label}</span>
                <span className="nav-label-short">{item.shortLabel}</span>
              </NavLink>
              {index < NAV_ITEMS.length - 1 && <span className="site-nav-divider">|</span>}
            </span>
          ))}
        </nav>
      </header>

      <div className="page-layout">
        <main className="page-main">
          <Routes>
            <Route
              path="/"
              element={<Dashboard wins={wins} isLoading={isLoading} onReset={loadScore} />}
            />
            <Route path="/blanko" element={<Blanko onWin={incrementWins} />} />
            <Route
              path="/slido"
              element={<Slido onWin={incrementWins} />}
            />
            <Route
              path="/tetro"
              element={<Tetro onWin={incrementWins} />}
            />
            <Route
              path="/tic-tac-toe"
              element={<TicTacToe onWin={incrementWins} />}
            />
            <Route path="/tic2" element={<Tic2 onWin={incrementWins} />} />
            <Route
              path="/2048"
              element={<Two048 onWin={incrementWins} />}
            />
            <Route
              path="/converter"
              element={<CurrencyConverter />}
            />
            <Route path="/guess" element={<NumberGuess onWin={incrementWins} />} />
            <Route path="/gomoku" element={<Gomoku />} />
            <Route path="/snake" element={<Snake onWin={() => addScore(10)} />} />
            <Route path="/math-speed" element={<MathSpeed onWin={() => addScore(1)} />} />
            <Route path="/mole" element={<WhackAMole />} />
            <Route path="/fruit1" element={<Fruit1 />} />
            <Route path="/mines" element={<Minesweeper />} />
            <Route path="/blackjack" element={<Blackjack />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <footer className="site-footer" />
      </div>
    </div>
  )
}

export default App
