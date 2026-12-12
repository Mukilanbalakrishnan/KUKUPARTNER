import { Link } from 'react-router-dom';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-sage)',
                }}
                aria-hidden="true"
              />
              <span
                style={{
                  fontWeight: 800,
                  letterSpacing: '0.18em',
                  fontSize: '0.9rem',
                  textTransform: 'uppercase',
                }}
              >
                RETURN TO NATURE
              </span>
            </div>
            <p
              style={{
                margin: 0,
                maxWidth: '34ch',
                color: 'rgba(246, 243, 233, 0.74)',
                fontSize: '0.95rem',
                lineHeight: 1.65,
              }}
            >
              An enquiry-led farm experiences and agricultural impact platform connecting
              families, learners, and institutions with verified rural stewards.
            </p>
          </div>

          <div>
            <h3 className="site-footer__heading">Experiences</h3>
            <ul className="site-footer__links">
              <li>
                <Link to="/experiences">Explore All</Link>
              </li>
              <li>
                <Link to="/farm-visits">Farm Visits</Link>
              </li>
              <li>
                <Link to="/farm-stays">Farm Stays</Link>
              </li>
              <li>
                <Link to="/workshops">Workshops &amp; Learning</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="site-footer__heading">Groups &amp; Impact</h3>
            <ul className="site-footer__links">
              <li>
                <Link to="/schools-colleges">Schools &amp; Colleges</Link>
              </li>
              <li>
                <Link to="/corporate-groups">Corporate Groups</Link>
              </li>
              <li>
                <Link to="/csr-projects">CSR Projects</Link>
              </li>
              <li>
                <Link to="/become-a-partner">Become a Partner</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="site-footer__heading">Platform &amp; Policies</h3>
            <ul className="site-footer__links">
              <li>
                <Link to="/about">About &amp; How It Works</Link>
              </li>
              <li>
                <Link to="/faq">Frequently Asked Questions</Link>
              </li>
              <li>
                <Link to="/contact">Contact Us</Link>
              </li>
              <li>
                <Link to="/policies/safety">Safety Policy</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>
            &copy; {CURRENT_YEAR} Farm Experiences &amp; Agriculture Impact Platform.
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem' }}>
            <Link to="/policies/privacy">Privacy</Link>
            <Link to="/policies/terms">Terms</Link>
            <Link to="/policies/cancellation">Cancellation &amp; Refund</Link>
            <Link to="/policies/safety">Safety</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
