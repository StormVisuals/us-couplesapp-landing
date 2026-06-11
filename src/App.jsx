import { useEffect } from 'react'
import './App.css'

const FEATURES = [
  {
    emoji: '📖',
    title: 'Memory Journal',
    description: 'Capture your favourite moments together. Photos, notes, and all the little things worth remembering.',
    bg: 'linear-gradient(135deg, #FFE8F3 0%, #F8E6FF 100%)',
  },
  {
    emoji: '💭',
    title: 'Mood Check-in',
    description: 'A gentle daily check-in to stay emotionally connected, even on the busiest days.',
    bg: 'linear-gradient(135deg, #E8F0FF 0%, #EDE6FF 100%)',
  },
  {
    emoji: '🎲',
    title: 'Questions & Games',
    description: 'Spark deeper conversations and laugh together with games and challenges made for two.',
    bg: 'linear-gradient(135deg, #FFF0E8 0%, #FFE8F3 100%)',
  },
  {
    emoji: '🗓️',
    title: 'Milestones Timeline',
    description: 'Celebrate every chapter of your story. First date, first trip, first everything.',
    bg: 'linear-gradient(135deg, #E8FFF3 0%, #E8F8FF 100%)',
  },
  {
    emoji: '🗺️',
    title: 'Bucket List',
    description: 'Dream big together. Build a shared list of adventures and experiences to tick off as one.',
    bg: 'linear-gradient(135deg, #FFF8E8 0%, #FFF0F8 100%)',
  },
  {
    emoji: '✨',
    title: 'Wishlist',
    description: 'Track what you want together — gifts, places, things to try. Never forget a great idea.',
    bg: 'linear-gradient(135deg, #F5E8FF 0%, #FFE8F3 100%)',
  },
]

function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('revealed')
        })
      },
      { threshold: 0.1 }
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

export default function App() {
  useScrollReveal()

  return (
    <div className="page">

      {/* NAV */}
      <nav className="nav">
        <div className="nav-inner">
          <div className="nav-logo">
            <img src="/logo.png" alt="Us." className="nav-logo-img" />
            <span className="nav-logo-text">Us.</span>
          </div>
          <a
            href="https://apps.apple.com/app/us-couples-app/id6769364246"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Download Free
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-orb hero-orb--1" />
        <div className="hero-orb hero-orb--2" />
        <div className="hero-inner">

          <div className="hero-content">
            <div className="hero-badge">💕 Made for couples</div>
            <h1 className="hero-headline">
              Everything your<br />
              <em>relationship</em><br />
              deserves.
            </h1>
            <p className="hero-sub">
              A private space for you and your partner to connect, remember, and grow together.
            </p>
            <div className="hero-ctas">
              <a
                href="https://apps.apple.com/app/us-couples-app/id6769364246"
                target="_blank"
                rel="noopener noreferrer"
                className="store-btn store-btn--apple"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22" aria-hidden="true">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
                <span>
                  <small>Download on the</small>
                  App Store
                </span>
              </a>
              <div className="store-btn store-btn--google">
                <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" aria-hidden="true">
                  <path d="M3.18 23.76c.3.16.63.24.97.24.4 0 .8-.11 1.15-.33l12.76-7.4-2.93-2.93-11.95 10.42zM.47 1.7C.18 2.07 0 2.59 0 3.25v17.5c0 .66.18 1.18.47 1.55l.08.08 9.8-9.8v-.23L.55 1.62.47 1.7zM20.6 10.47l-2.6-1.51-3.26 3.26 3.26 3.26 2.61-1.51c.75-.43.75-1.07 0-1.5zM4.15.57L16.91 7.97 14 10.89 2.02.47A2.08 2.08 0 014.15.57z" />
                </svg>
                <span>
                  <small>Coming soon on</small>
                  Google Play
                </span>
              </div>
            </div>
          </div>

          {/* PHONE MOCKUP */}
          <div className="hero-visual">
            <div className="phone-wrap">
              <div className="phone-frame">
                <div className="phone-notch" />
                <div className="phone-screen">

                  {/* App logo */}
                  <div className="app-logo-area">
                    <img src="/logo.png" alt="Us." className="app-logo-img" />
                  </div>

                  {/* Couple avatars */}
                  <div className="app-avatars">
                    <div className="app-avatar app-avatar--1">
                      <span>L</span>
                    </div>
                    <div className="app-avatar app-avatar--2">
                      <span>A</span>
                    </div>
                  </div>

                  {/* Couple stats header */}
                  <div className="app-stats-label">COUPLE STATS</div>
                  <div className="app-stats-row">
                    <div className="app-stat">
                      <div className="app-stat-num">2</div>
                      <div className="app-stat-unit">YEARS</div>
                    </div>
                    <div className="app-stat-divider" />
                    <div className="app-stat">
                      <div className="app-stat-num">24</div>
                      <div className="app-stat-unit">DAYS</div>
                    </div>
                    <div className="app-stat-together">together</div>
                  </div>

                  {/* Big stats cards */}
                  <div className="app-cards-row">
                    <div className="app-big-card app-big-card--pink">
                      <div className="app-big-num">754</div>
                      <div className="app-big-label">Days Together</div>
                      <div className="app-big-icon">♥</div>
                    </div>
                    <div className="app-big-card app-big-card--teal">
                      <div className="app-big-num">0</div>
                      <div className="app-big-label">Milestones</div>
                      <div className="app-big-icon">★</div>
                    </div>
                  </div>

                  {/* Journal mini cards */}
                  <div className="app-journal-card">
                    <div className="app-journal-img" style={{ background: 'linear-gradient(135deg, #FF8A65, #E91E8C)' }} />
                    <div className="app-journal-info">
                      <div className="app-journal-title">Beach Day</div>
                      <div className="app-journal-tag">🌊 Happy, Adventure</div>
                    </div>
                  </div>

                  <div className="app-journal-card">
                    <div className="app-journal-img" style={{ background: 'linear-gradient(135deg, #7B3FA6, #3F51B5)' }} />
                    <div className="app-journal-info">
                      <div className="app-journal-title">Gin Day</div>
                      <div className="app-journal-tag">🍸 Romantic</div>
                    </div>
                  </div>

                  {/* Bottom nav */}
                  <div className="app-nav">
                    <div className="app-nav-item app-nav-item--active">
                      <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
                      <span>Home</span>
                    </div>
                    <div className="app-nav-item">
                      <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/></svg>
                      <span>Memories</span>
                    </div>
                    <div className="app-nav-item">
                      <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M20.5 11H19V7c0-1.1-.9-2-2-2h-4V3.5a2.5 2.5 0 0 0-5 0V5H4c-1.1 0-1.99.9-1.99 2v3.8H3.5c1.49 0 2.7 1.21 2.7 2.7s-1.21 2.7-2.7 2.7H2V20c0 1.1.9 2 2 2h3.8v-1.5c0-1.49 1.21-2.7 2.7-2.7s2.7 1.21 2.7 2.7V22H17c1.1 0 2-.9 2-2v-4h1.5a2.5 2.5 0 0 0 0-5z"/></svg>
                      <span>Games</span>
                    </div>
                    <div className="app-nav-item">
                      <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z"/></svg>
                      <span>Lists</span>
                    </div>
                    <div className="app-nav-item">
                      <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
                      <span>Account</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating pills */}
              <div className="float-pill float-pill--1">✨ 754 days together</div>
              <div className="float-pill float-pill--2">🎲 New challenge!</div>
              <div className="float-pill float-pill--3">📖 23 memories</div>
            </div>
          </div>

        </div>
        <div className="scroll-hint">scroll to discover ↓</div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <div className="section-wrap">
          <div className="section-head reveal">
            <p className="eyebrow">Built for two</p>
            <h2 className="section-title">
              Everything you need to<br />
              <em>nurture your love</em>
            </h2>
            <p className="section-sub">Six thoughtfully designed features that keep your connection alive and growing.</p>
          </div>
          <div className="features-grid">
            {FEATURES.map((f, i) => (
              <div
                key={f.title}
                className="feature-card reveal"
                style={{ '--delay': `${i * 80}ms`, background: f.bg }}
              >
                <div className="feature-icon">{f.emoji}</div>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band">
        <div className="cta-band-orb" />
        <div className="cta-inner reveal">
          <div className="cta-hearts">💕</div>
          <h2 className="cta-title">
            Your story is<br />
            <em>worth celebrating</em>
          </h2>
          <p className="cta-sub">Join thousands of couples building something beautiful together.</p>
          <a
            href="https://apps.apple.com/app/us-couples-app/id6769364246"
            target="_blank"
            rel="noopener noreferrer"
            className="store-btn store-btn--apple store-btn--lg"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" width="26" height="26" aria-hidden="true">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
            </svg>
            <span>
              <small>Download on the</small>
              App Store — It's Free
            </span>
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-logo">
            <img src="/logo.png" alt="Us." className="footer-logo-img" />
            <span>Us. Couples App</span>
          </div>
          <p className="footer-tagline">A private space for two.</p>
          <p className="footer-copy">© 2025 Us. Couples App. Made with 💕 for couples everywhere.</p>
        </div>
      </footer>

    </div>
  )
}
