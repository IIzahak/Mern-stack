import { useState } from 'react'
import type { FormEvent } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [count, setCount] = useState(0)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (email.trim().length > 0) {
      setSubscribed(true)
    }
  }

  return (
    <main className="app-shell">
      <header className="hero-section">
        <div className="hero-copy">
          <span className="eyebrow">Clerk React Frontend</span>
          <h1>Create a modern product landing page with Vite + React.</h1>
          <p>
            Use the existing project files to launch a clean responsive frontend.
            This page combines hero branding, feature cards, and a simple email subscription form.
          </p>
          <div className="hero-actions">
            <button type="button" onClick={() => setCount((value) => value + 1)}>
              Clicked {count} times
            </button>
            <a href="#features" className="primary-link">
              Explore features
            </a>
          </div>
          <form className="newsletter" onSubmit={handleSubmit}>
            <label htmlFor="email">Join early access</label>
            <div className="newsletter-fields">
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value)
                  setSubscribed(false)
                }}
              />
              <button type="submit">Subscribe</button>
            </div>
            {subscribed && <p className="success">Thanks! We’ll email you at {email}.</p>}
          </form>
        </div>

        <div className="hero-visual">
          <div className="badges">
            <img src={reactLogo} alt="React logo" />
            <img src={viteLogo} alt="Vite logo" />
          </div>
          <img src={heroImg} alt="Illustration" />
        </div>
      </header>

      <section className="feature-grid" id="features">
        <article className="feature-card">
          <h2>Fast setup</h2>
          <p>Run the app instantly with Vite and use React 19 for a fast developer experience.</p>
        </article>
        <article className="feature-card">
          <h2>Responsive design</h2>
          <p>Designed to look great on desktop and mobile without adding extra dependencies.</p>
        </article>
        <article className="feature-card">
          <h2>Polished UI</h2>
          <p>Simple, modern styling with clear visual hierarchy and accessible spacing.</p>
        </article>
      </section>

      <footer className="page-footer">
        <p>Built with React, Vite, and the existing Clerk React starter files.</p>
      </footer>
    </main>
  )
}

export default App
