import { Link } from 'react-router-dom'

export default function Privacy() {
  return (
    <div className="page">
      <div className="doc-header">
        <Link to="/" className="back-link">← Lethe</Link>
        <h1 className="doc-title">Privacy Policy</h1>
        <p className="doc-date">Last updated: March 2026</p>
      </div>

      <div className="doc-body">
        <section className="doc-section">
          <h2>Our commitment</h2>
          <p>
            Lethe was built on a single premise: what you confess here should not define you elsewhere.
            We take privacy seriously and collect as little data as possible.
          </p>
        </section>

        <section className="doc-section">
          <h2>What we collect</h2>
          <p>We do not create user accounts. We do not require your name, email address, or any personal identifier to use Lethe.</p>
          <p>When you post a confession, we may temporarily associate it with:</p>
          <ul>
            <li>An approximate geographic location (derived from your device, only when you explicitly allow it)</li>
            <li>A session-level anonymous identifier, which is not linked to your identity</li>
          </ul>
          <p>No personally identifiable information is stored alongside your confession.</p>
        </section>

        <section className="doc-section">
          <h2>Ephemeral content</h2>
          <p>
            Confessions are automatically deleted after approximately 24 hours. We do not retain
            any permanent record of what was written. Deleted content is not recoverable by us or by you.
          </p>
        </section>

        <section className="doc-section">
          <h2>Location data</h2>
          <p>
            Location is used only to place a confession geographically and to show you nearby content.
            We do not store precise location data beyond the session. We do not sell or share location
            information with third parties.
          </p>
        </section>

        <section className="doc-section">
          <h2>Analytics and tracking</h2>
          <p>
            We may collect aggregate, anonymised usage statistics (such as number of active sessions
            or general regions of activity) solely for the purpose of improving the service. These
            statistics cannot be used to identify individual users.
          </p>
          <p>We do not use advertising trackers or third-party profiling services.</p>
        </section>

        <section className="doc-section">
          <h2>Data sharing</h2>
          <p>
            We do not sell, rent, or trade any user data. We do not share data with third parties
            except as required by law or to operate essential infrastructure (such as hosting providers),
            and only to the minimum extent necessary.
          </p>
        </section>

        <section className="doc-section">
          <h2>Minors</h2>
          <p>
            Lethe is not intended for use by anyone under the age of 17. We do not knowingly collect
            data from minors. If we become aware that a minor has submitted content, we will remove
            it promptly.
          </p>
        </section>

        <section className="doc-section">
          <h2>Changes to this policy</h2>
          <p>
            We may update this Privacy Policy from time to time. Any changes will be reflected on
            this page with an updated date. Continued use of Lethe after changes constitutes
            acceptance of the revised policy.
          </p>
        </section>

        <section className="doc-section">
          <h2>Contact</h2>
          <p>
            Questions about this policy? Reach us at{' '}
            <a href="mailto:support@getlethe.com" className="inline-link">support@getlethe.com</a>.
          </p>
        </section>
      </div>

      <footer className="footer">
        <nav className="footer-links">
          <Link to="/" className="footer-link">Home</Link>
          <Link to="/terms" className="footer-link">Terms of Use</Link>
          <a href="mailto:support@getlethe.com" className="footer-link">Contact</a>
        </nav>
        <p className="footer-copy">© {new Date().getFullYear()} Lethe. All rights reserved.</p>
      </footer>
    </div>
  )
}
