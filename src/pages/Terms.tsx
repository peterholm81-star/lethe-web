import { Link } from 'react-router-dom'

export default function Terms() {
  return (
    <div className="page">
      <div className="doc-header">
        <Link to="/" className="back-link">← Lethe</Link>
        <h1 className="doc-title">Terms of Use</h1>
        <p className="doc-date">Last updated: March 2026</p>
      </div>

      <div className="doc-body">
        <section className="doc-section">
          <h2>Agreement</h2>
          <p>
            By using Lethe, you agree to these Terms of Use. If you do not agree, please
            do not use the app. These terms apply to the Lethe mobile application and
            this website, collectively referred to as "the Service."
          </p>
        </section>

        <section className="doc-section">
          <h2>What Lethe is</h2>
          <p>
            Lethe is an anonymous platform for ephemeral confessions. Content posted through
            the Service is publicly visible to other users and is automatically deleted after
            approximately 24 hours. Lethe does not verify the identity of its users.
          </p>
        </section>

        <section className="doc-section">
          <h2>Eligibility</h2>
          <p>
            You must be at least 17 years old to use Lethe. By using the Service, you
            represent that you meet this requirement.
          </p>
        </section>

        <section className="doc-section">
          <h2>Acceptable use</h2>
          <p>You agree not to use Lethe to:</p>
          <ul>
            <li>Post content that is illegal, threatening, or incites violence</li>
            <li>Harass, bully, or target specific individuals</li>
            <li>Share content that sexually exploits minors in any form</li>
            <li>Distribute spam, malware, or automated content</li>
            <li>Impersonate any person or entity</li>
            <li>Circumvent or attempt to compromise the security of the Service</li>
          </ul>
          <p>
            We reserve the right to remove content that violates these terms without notice.
          </p>
        </section>

        <section className="doc-section">
          <h2>Content ownership</h2>
          <p>
            You retain any rights you hold in content you post. By posting, you grant Lethe
            a limited, non-exclusive licence to display and transmit that content to other
            users solely for the operation of the Service. This licence terminates when the
            content is deleted (approximately 24 hours after posting).
          </p>
        </section>

        <section className="doc-section">
          <h2>No warranties</h2>
          <p>
            Lethe is provided "as is" without any warranty of any kind. We do not guarantee
            uninterrupted availability, accuracy of content, or that any specific confession
            will remain visible for a full 24-hour period. We make no representations
            about the suitability of the Service for any particular purpose.
          </p>
        </section>

        <section className="doc-section">
          <h2>Limitation of liability</h2>
          <p>
            To the maximum extent permitted by applicable law, Lethe and its operators shall
            not be liable for any indirect, incidental, special, or consequential damages
            arising from your use of the Service or from any content posted by other users.
          </p>
        </section>

        <section className="doc-section">
          <h2>Termination</h2>
          <p>
            We may suspend or terminate access to the Service at any time, for any reason,
            without prior notice — including in response to violations of these terms.
          </p>
        </section>

        <section className="doc-section">
          <h2>Changes to these terms</h2>
          <p>
            We may revise these Terms of Use at any time. Changes take effect when posted
            to this page. Continued use of the Service after changes constitutes acceptance
            of the revised terms.
          </p>
        </section>

        <section className="doc-section">
          <h2>Contact</h2>
          <p>
            Questions about these terms? Contact us at{' '}
            <a href="mailto:support@getlethe.com" className="inline-link">support@getlethe.com</a>.
          </p>
        </section>
      </div>

      <footer className="footer">
        <nav className="footer-links">
          <Link to="/" className="footer-link">Home</Link>
          <Link to="/privacy" className="footer-link">Privacy Policy</Link>
          <a href="mailto:support@getlethe.com" className="footer-link">Contact</a>
        </nav>
        <p className="footer-copy">© {new Date().getFullYear()} Lethe. All rights reserved.</p>
      </footer>
    </div>
  )
}
