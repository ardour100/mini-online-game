import { NavLink, Navigate, Route, Routes } from 'react-router-dom'
import heroImg from './assets/hero.png'
import './App.css'

const NAV_ITEMS = [
  { label: 'Home', shortLabel: 'H', path: '/' },
  { label: 'Blanko', shortLabel: 'B', path: '/blanko' },
  { label: 'Slido', shortLabel: 'S', path: '/slido' },
  { label: 'Tetro', shortLabel: 'T', path: '/tetro' },
]

function Page({ title, description }) {
  return (
    <section className="page-panel" aria-labelledby="page-title">
      <h1 id="page-title">{title}</h1>
      <p>{description}</p>
    </section>
  )
}

function App() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <NavLink to="/" className="site-logo-link" aria-label="Go to Home page">
          <img src={heroImg} alt="Site logo" className="site-logo" />
        </NavLink>

        <nav className="site-nav" aria-label="Primary navigation">
          {NAV_ITEMS.map((item, index) => (
            <span key={item.path} className="site-nav-item">
              <NavLink to={item.path} className={({ isActive }) => (isActive ? 'is-active' : '')} end={item.path === '/'}>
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
              element={<Page title="Home" description="Main body area for the home screen." />}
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
