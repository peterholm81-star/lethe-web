import { Link } from 'react-router-dom'

function PhoneWorldFeed() {
  return (
    <div className="phone-screen">
      <div className="mock-feed">
        <div className="mock-feed-header">
          <div className="mock-feed-header-dot" />
          <div className="mock-feed-header-bar" />
        </div>
        <div className="mock-post">
          <div className="mock-line" style={{ width: '88%' }} />
          <div className="mock-line" style={{ width: '72%' }} />
          <div className="mock-line mock-line--accent" style={{ width: '38%' }} />
        </div>
        <div className="mock-post">
          <div className="mock-line" style={{ width: '95%' }} />
          <div className="mock-line" style={{ width: '60%' }} />
        </div>
        <div className="mock-post">
          <div className="mock-line" style={{ width: '80%' }} />
          <div className="mock-line" style={{ width: '90%' }} />
          <div className="mock-line" style={{ width: '45%' }} />
          <div className="mock-line mock-line--accent" style={{ width: '32%' }} />
        </div>
        <div className="mock-post mock-post--faded">
          <div className="mock-line" style={{ width: '70%' }} />
          <div className="mock-line" style={{ width: '50%' }} />
        </div>
      </div>
    </div>
  )
}

function PhoneNearMe() {
  return (
    <div className="phone-screen">
      <div className="mock-map">
        <div className="mock-ring" style={{ width: '220px', height: '220px', opacity: 0.06 }} />
        <div className="mock-ring" style={{ width: '150px', height: '150px', opacity: 0.1 }} />
        <div className="mock-ring" style={{ width: '80px', height: '80px', opacity: 0.18 }} />
        <div className="mock-center-dot" />
        <div className="mock-pin" style={{ top: '28%', left: '62%' }} />
        <div className="mock-pin mock-pin--dim" style={{ top: '55%', left: '30%' }} />
        <div className="mock-pin mock-pin--dim" style={{ top: '68%', left: '65%' }} />
        <div className="mock-map-label">3 near you</div>
      </div>
    </div>
  )
}

function PhoneWrite() {
  return (
    <div className="phone-screen">
      <div className="mock-write">
        <div className="mock-write-header">
          <div className="mock-line mock-line--prompt" style={{ width: '65%' }} />
          <div className="mock-line" style={{ width: '90%', marginTop: '6px' }} />
          <div className="mock-line" style={{ width: '75%' }} />
          <div className="mock-line" style={{ width: '50%' }} />
        </div>
        <div className="mock-textarea" />
        <div className="mock-write-footer">
          <div className="mock-location-tag">
            <div className="mock-location-dot" />
            <div className="mock-line" style={{ width: '60px', height: '5px' }} />
          </div>
          <div className="mock-submit-btn" />
        </div>
      </div>
    </div>
  )
}

export default function Home() {
  return (
    <div className="page">

      {/* Hero */}
      <section className="hero">
        <h1 className="hero-title">Lethe</h1>
        <p className="hero-subtitle">A place for the thoughts you never say out loud.</p>
        <p className="hero-tagline">Anonymous. Ephemeral. Real.</p>
        <div className="hero-buttons">
          <a href="#" className="btn btn-store" aria-disabled="true">
            <span className="btn-store-icon">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98l-.09.06c-.22.15-2.18 1.27-2.15 3.8.02 3.02 2.65 4.03 2.68 4.04l-.08.28zM13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
            </span>
            <span>
              <span className="btn-store-label">Download on the</span>
              <span className="btn-store-name">App Store</span>
            </span>
          </a>
          <a href="#" className="btn btn-store" aria-disabled="true">
            <span className="btn-store-icon">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M3.18 23.76c.3.17.64.23.99.17l13.12-7.56-2.79-2.79-11.32 10.18zM.4 1.1C.15 1.42 0 1.88 0 2.47v19.06c0 .59.15 1.05.4 1.37l.07.07 10.67-10.67v-.25L.47 1.03.4 1.1zM20.52 10.61l-2.74-1.58-3.07 3.07 3.07 3.07 2.76-1.59c.79-.45.79-1.19-.02-1.97zM4.17.24L17.29 7.8l-2.79 2.79L3.18.41C3.48.24 3.88.18 4.17.24z" />
              </svg>
            </span>
            <span>
              <span className="btn-store-label">Get it on</span>
              <span className="btn-store-name">Google Play</span>
            </span>
          </a>
        </div>
        <p className="hero-coming-soon">Coming soon to iPhone and Android.</p>

        {/* Trust strip */}
        <div className="trust-strip">
          <span className="trust-item">No profiles</span>
          <span className="trust-sep" aria-hidden="true">·</span>
          <span className="trust-item">No public identity</span>
          <span className="trust-sep" aria-hidden="true">·</span>
          <span className="trust-item">Disappears after 24 hours</span>
        </div>
      </section>

      <div className="divider" />

      {/* What Lethe is */}
      <section className="content-section content-section--centered">
        <h2 className="section-title">What is Lethe?</h2>
        <div className="prompt-block">
          <p className="prompt-text">"If no one ever knew, I would..."</p>
        </div>
        <p className="section-body">
          Lethe is a space where people finish that sentence honestly. No usernames.
          No followers. No performance. Just the quiet truth of what you'd do or say
          if there were no consequences, no judgment, and no memory.
        </p>
      </section>

      <div className="divider" />

      {/* See Lethe — screenshots */}
      <section className="screenshots-section">
        <h2 className="section-title">See Lethe</h2>
        <p className="section-intro">A quiet look at the app experience.</p>
        <div className="phone-scroll">
          <div className="phone-cards">

            <div className="phone-card">
              <div className="phone-frame">
                <PhoneWorldFeed />
              </div>
              <span className="phone-label">World feed</span>
            </div>

            <div className="phone-card">
              <div className="phone-frame">
                <PhoneNearMe />
              </div>
              <span className="phone-label">Near me</span>
            </div>

            <div className="phone-card">
              <div className="phone-frame">
                <PhoneWrite />
              </div>
              <span className="phone-label">Write</span>
            </div>

          </div>
        </div>
      </section>

      <div className="divider" />

      {/* How it works */}
      <section className="content-section content-section--centered">
        <h2 className="section-title">How it works</h2>
        <div className="pillars">
          <div className="pillar">
            <span className="pillar-icon">✦</span>
            <h3 className="pillar-heading">Write from where you stand</h3>
            <p className="pillar-body">
              Location is used only to place your confession in the world. Nothing more.
            </p>
          </div>
          <div className="pillar">
            <span className="pillar-icon">✦</span>
            <h3 className="pillar-heading">Read from anywhere</h3>
            <p className="pillar-body">
              Browse confessions from people near you or around the world.
            </p>
          </div>
          <div className="pillar">
            <span className="pillar-icon">✦</span>
            <h3 className="pillar-heading">No profiles, no identity</h3>
            <p className="pillar-body">
              There is no account to create, no history to accumulate, no permanent record.
            </p>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* Nothing lasts */}
      <section className="content-section content-section--centered">
        <h2 className="section-title">Nothing lasts</h2>
        <p className="section-body">
          Every confession disappears after approximately 24 hours. What you share
          fades like a whisper. That is by design — release it, and let it go.
        </p>
      </section>

      <div className="divider" />

      {/* Why the name */}
      <section className="content-section content-section--centered">
        <h2 className="section-title">Why Lethe?</h2>
        <p className="section-body">
          In Greek mythology, Lethe was the river of forgetting — one of the five rivers
          of the underworld. Souls who drank from it lost all memory of their earthly lives.
          We named this app after that river. Not to erase who you are, but to give you a
          place where what you say does not follow you.
        </p>
        <p className="myth-note">λήθη — oblivion, concealment, forgetting.</p>
      </section>

      <div className="divider" />

      {/* Footer */}
      <footer className="footer">
        <nav className="footer-links">
          <Link to="/privacy" className="footer-link">Privacy Policy</Link>
          <Link to="/terms" className="footer-link">Terms of Use</Link>
          <a href="mailto:support@getlethe.com" className="footer-link">Contact</a>
        </nav>
        <p className="footer-copy">© {new Date().getFullYear()} Lethe. All rights reserved.</p>
      </footer>

    </div>
  )
}
