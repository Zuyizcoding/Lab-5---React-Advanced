import { Suspense, lazy, useState } from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import Cart from './components/Cart'
import LaggyList from './components/LaggyList'
import LoadingSpinner from './components/LoadingSpinner'
import Modal from './components/Modal'
import Tabs from './components/Tabs'
import UserProfile from './components/UserProfile'
import LoginForm from './components/LoginForm'
import { Bomb, ErrorBoundary } from './components/ErrorBoundary'
import './App.css'

const AdminPanel = lazy(() => import('./pages/AdminPanel'))

function HomePage() {
  const [showModal, setShowModal] = useState(false)
  const [clicks, setClicks] = useState(0)

  return (
    <div className="grid">
      <UserProfile />
      <Cart />
      <LaggyList />

      <section className="card">
        <h3>Exercise 3.1 — Compound Tabs</h3>
        <Tabs defaultIndex={0}>
          <Tabs.List>
            <Tabs.Tab index={0}>React</Tabs.Tab>
            <Tabs.Tab index={1}>Redux</Tabs.Tab>
          </Tabs.List>
          <div className="divider" />
          <Tabs.Panel index={0}>React is a library for building UIs.</Tabs.Panel>
          <Tabs.Panel index={1}>Redux manages global state predictably.</Tabs.Panel>
        </Tabs>
      </section>

      <section
        className="card"
        onClick={() => setClicks((c) => c + 1)}
        data-testid="modal-parent"
      >
        <h3>Exercise 3.2 — Portal Modal</h3>
        <p>Parent clicks counted even when clicking portal button: {clicks}</p>
        <button onClick={() => setShowModal(true)}>Open modal</button>
        <Modal open={showModal} onClose={() => setShowModal(false)}>
          <h4>Portal content</h4>
          <p>Clicking buttons here still bubbles to parent.</p>
          <button onClick={() => setShowModal(false)}>Close</button>
        </Modal>
      </section>

      <LoginForm />

      <section className="card">
        <h3>Exercise 4.2 — Error Boundary</h3>
        <ErrorBoundary fallback={<p>Something went wrong</p>}>
          <Bomb />
        </ErrorBoundary>
      </section>
    </div>
  )
}

function App() {
  return (
    <div className="app">
      <header className="topbar">
        <h1>Lab 5 — React Advanced</h1>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/admin">Admin Panel</Link>
        </nav>
      </header>

      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/admin"
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <AdminPanel />
              </Suspense>
            }
          />
        </Routes>
      </Suspense>
    </div>
  )
}

export default App
