import { useEffect } from 'react'
import './App.css'

const PREVIEW_FEATURES = [
  { emoji: '📸', title: 'Memories',    bg: '#F0F8FF' },
  { emoji: '🎲', title: 'Quiz Games',  bg: '#FFF0F7' },
  { emoji: '🏆', title: 'Challenges',  bg: '#F5F0FF' },
  { emoji: '🗺️', title: 'Bucket List', bg: '#FFF8EE' },
  { emoji: '✨', title: 'Wishlists',   bg: '#FFFBF0' },
]

const DEEP_FEATURES = [
  {
    emoji: '📸',
    title: 'Memory Journal',
    desc: 'Capture every moment together. Photos, notes, and feelings — all stored in a beautiful private journal only you two can see.',
    bg: '#F0F8FF',
  },
  {
    emoji: '🎲',
    title: 'Quiz Games & Challenges',
    desc: 'How well do you really know each other? Fun couples quizzes, challenges, and games designed to bring you closer.',
    bg: '#FFF0F7',
  },
  {
    emoji: '🗺️',
    title: 'Bucket List',
    desc: 'Dream big together. Build a shared list of adventures and experiences you want to tick off as one.',
    bg: '#FFF8EE',
  },
  {
    emoji: '✨',
    title: 'Wishlists',
    desc: 'Track what you want together — gifts, places, things to try. Never forget a great idea again.',
    bg: '#FFFBF0',
  },
]

const BENEFITS = [
  { emoji: '🔒', title: 'Completely Private', desc: 'Your space is just for the two of you. No strangers, no noise.', bg: '#FFF0F7' },
  { emoji: '📱', title: 'Always With You', desc: 'Your love story, in your pocket. Accessible anytime on iOS.', bg: '#F5F0FF' },
  { emoji: '💞', title: 'Built for Two', desc: 'Every single feature is designed for couples, not individuals.', bg: '#FFF4EE' },
  { emoji: '🌱', title: 'Grow Together', desc: 'Track your journey and celebrate how far you have come.', bg: '#F0FFF8' },
]

function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])
}

export default function App() {
  useScrollReveal()

  return (
    <div className="page">

      {/* NAV */}
      <nav className="nav">
        <div className="nav-pill">
          <div className="nav-brand">
            <img src="/logo.png" alt="Us." className="nav-logo-img" />
            <span>Us.</span>
          </div>
          <a
            href="https://apps.apple.com/app/us-couples-app/id6769364246"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-cta"
          >
            Download
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-phone-wrap">
          <img src="/icon-heart.png"     alt="" className="float-emoji fe-1" />
          <img src="/icon-quiz.png"      alt="" className="float-emoji fe-2" />
          <img src="/icon-map.png"       alt="" className="float-emoji fe-3" />
          <img src="/icon-challenge.png" alt="" className="float-emoji fe-4" />
          <img src="/icon-questions.png" alt="" className="float-emoji fe-5" />
          <img src="/icon-ideas.png"     alt="" className="float-emoji fe-6" />

          <div className="phone-frame">
            <div className="phone-notch" />
            <div className="phone-screen">
              <img src="/app-screenshot.PNG" alt="Us. app screenshot" className="phone-screenshot" />
            </div>
          </div>
        </div>

        <div className="hero-text">
          <div className="hero-badge">💕 Made for couples</div>
          <h1 className="hero-headline">
            Your love story<br />
            <em>deserves its<br />own space.</em>
          </h1>
          <p className="hero-sub">
            A private app for you and your partner to connect, remember, and grow together.
          </p>
          <div className="hero-ctas">
            <a
              href="https://apps.apple.com/app/us-couples-app/id6769364246"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-apple"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22" aria-hidden="true">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              <span>
                <small>Download on the</small>
                App Store — Free
              </span>
            </a>
            <div className="btn-google">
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
      </section>

      {/* WHAT IS US? */}
      <section className="what-section">
        <div className="wrap">
          <h2 className="sec-title reveal">What is <em>Us.</em>?</h2>
          <p className="sec-sub reveal">
            A private space built exclusively for you and your partner — to stay close, celebrate your story, and grow stronger together.
          </p>
          <div className="what-grid">
            {PREVIEW_FEATURES.map((f, i) => (
              <div
                key={f.title}
                className="what-card reveal"
                style={{ '--delay': `${i * 110}ms` }}
              >
                <div className="what-card-top" style={{ background: f.bg }}>
                  <span className="what-card-emoji">{f.emoji}</span>
                </div>
                <div className="what-card-bottom">
                  <strong>{f.title}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DEEP FEATURES */}
      <section className="deep-section">
        <div className="wrap">
          <h2 className="sec-title reveal">Everything your<br /><em>relationship deserves.</em></h2>
          <p className="sec-sub reveal">Thoughtfully designed features that keep your connection alive and growing.</p>
          {DEEP_FEATURES.map((f, i) => (
            <div
              key={f.title}
              className={`feat-row reveal ${i % 2 === 1 ? 'feat-row--flip' : ''}`}
              style={{ '--delay': `${i * 60}ms` }}
            >
              <div className="feat-card" style={{ background: f.bg }}>
                <span className="feat-emoji">{f.emoji}</span>
                <span className="feat-card-label">{f.title}</span>
              </div>
              <div className="feat-text">
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BENEFITS */}
      <section className="benefits-section">
        <div className="wrap">
          <h2 className="sec-title reveal">Love is in<br /><em>the details.</em></h2>
          <p className="sec-sub reveal">Every feature is designed with intention, built to bring you closer.</p>
          <div className="benefits-grid">
            {BENEFITS.map((b, i) => (
              <div
                key={b.title}
                className="benefit-card reveal"
                style={{ '--delay': `${i * 80}ms`, background: b.bg }}
              >
                <span className="benefit-emoji">{b.emoji}</span>
                <h3 className="benefit-title">{b.title}</h3>
                <p className="benefit-desc">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="wrap">
          <div className="cta-inner reveal">
            <span className="cta-hearts">💕</span>
            <h2 className="sec-title">Your story is<br /><em>worth celebrating.</em></h2>
            <p className="sec-sub">Join couples building something beautiful together.</p>
            <a
              href="https://apps.apple.com/app/us-couples-app/id6769364246"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-apple btn-apple--lg"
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
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-logo">
            <img src="/logo.png" alt="Us." className="footer-logo-img" />
            <span>Us. Couples App</span>
          </div>
          <p className="footer-tag">A private space for two.</p>
          <p className="footer-copy">© 2025 Us. Couples App. Made with 💕 for couples everywhere.</p>
        </div>
      </footer>

    </div>
  )
}
