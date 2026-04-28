import { useEffect, useRef, useState } from 'react'
import { NavLink, Navigate, Route, Routes } from 'react-router-dom'
import heroImg from './assets/hero.png'
import './App.css'

const NAV_ITEMS = [
  { label: 'Home', shortLabel: 'H', path: '/' },
  { label: 'Blanko', shortLabel: 'B', path: '/blanko' },
  { label: 'Slido', shortLabel: 'S', path: '/slido' },
  { label: 'Tetro', shortLabel: 'T', path: '/tetro' },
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
            <Route
              path="/blanko"
              element={<Page title="Blanko" description="Main body area for the Blanko screen." />}
            />
            <Route
              path="/slido"
              element={<Page title="Slido" description="Main body area for the Slido screen." />}
            />
            <Route
              path="/tetro"
              element={<Page title="Tetro" description="Main body area for the Tetro screen." />}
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
