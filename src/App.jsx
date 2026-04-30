import { useEffect, useRef, useState } from 'react'
import { NavLink, Navigate, Route, Routes } from 'react-router-dom'
import heroImg from './assets/hero.png'
import Slido from './pages/Slido.jsx'
import Tetro from './pages/Tetro.jsx'
import Two048 from './pages/Two048.jsx'
import './App.css'

const NAV_ITEMS = [
  { label: 'Home', shortLabel: 'H', path: '/' },
  { label: 'Blanko', shortLabel: 'B', path: '/blanko' },
  { label: 'Slido', shortLabel: 'S', path: '/slido' },
  { label: 'Tetro', shortLabel: 'T', path: '/tetro' },
  { label: '2048', shortLabel: '2', path: '/2048' },
]

const BLANKO_STRINGS = [
  'the fat cats',
  'larger frogs',
  'banana cakes',
  'unsw vs usyd',
  'french toast',
  'hawaii pizza',
  'barack obama',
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

function createBlankoRound() {
  const answer = BLANKO_STRINGS[Math.floor(Math.random() * BLANKO_STRINGS.length)]
  const letters = answer.split('')
  const fillableIndexes = letters
    .map((character, index) => (character === ' ' ? null : index))
    .filter((index) => index !== null)
  const hiddenIndexes = []

  while (hiddenIndexes.length < 3) {
    const candidateIndex =
      fillableIndexes[Math.floor(Math.random() * fillableIndexes.length)]

    if (!hiddenIndexes.includes(candidateIndex)) {
      hiddenIndexes.push(candidateIndex)
    }
  }

  return {
    answer,
    hiddenIndexes,
    guesses: Object.fromEntries(hiddenIndexes.map((index) => [index, ''])),
  }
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

function Blanko({ onWin }) {
  const [round, setRound] = useState(() => createBlankoRound())

  function resetRound() {
    setRound(createBlankoRound())
  }

  function handleGuessChange(index, value) {
    const nextCharacter = value.slice(-1)

    setRound((currentRound) => {
      const nextGuesses = {
        ...currentRound.guesses,
        [index]: nextCharacter,
      }

      const nextRound = {
        ...currentRound,
        guesses: nextGuesses,
      }

      const allFilled = currentRound.hiddenIndexes.every(
        (hiddenIndex) => nextGuesses[hiddenIndex] !== ''
      )

      if (!allFilled) {
        return nextRound
      }

      const isCorrect = currentRound.hiddenIndexes.every(
        (hiddenIndex) =>
          nextGuesses[hiddenIndex].toLowerCase() ===
          currentRound.answer[hiddenIndex].toLowerCase()
      )

      if (!isCorrect) {
        return nextRound
      }

      window.setTimeout(() => {
        alert('Correct!')
        onWin()
        resetRound()
      }, 0)

      return nextRound
    })
  }

  return (
    <section className="page-panel blanko-panel" aria-label="Blanko game">
      <div className="blanko-row">
        {round.answer.split('').map((character, index) => {
          const isHidden = round.hiddenIndexes.includes(index)

          return (
            <div key={`${round.answer}-${index}`} className="blanko-cell">
              {isHidden ? (
                <input
                  type="text"
                  value={round.guesses[index]}
                  onChange={(event) => handleGuessChange(index, event.target.value)}
                  className="blanko-input"
                  maxLength={1}
                  aria-label={`Blanko letter ${index + 1}`}
                />
              ) : (
                <span className="blanko-character">{character}</span>
              )}
            </div>
          )
        })}
      </div>

      <button type="button" className="blanko-reset" onClick={resetRound}>
        Reset
      </button>
    </section>
  )
}

function Page({ title, description }) {
  return (
    <section className="page-panel" aria-labelledby="page-title">
      <h1 id="page-title">{title}</h1>
      <p>{description}</p>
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
              path="/2048"
              element={<Two048 onWin={incrementWins} />}
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <footer className="site-footer" />
      </div>
    </div>
  )
}

export default App
