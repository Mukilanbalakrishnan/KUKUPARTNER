import { Link } from 'react-router-dom';

const CURRENT_YEAR = new Date().getFullYear();

export function FooterCopyright() {
  return (
    <div className="footer-copyright">
      <span>&copy; {CURRENT_YEAR} Kuku Partner. All Rights Reserved.</span>
      <span className="footer-copyright-divider" aria-hidden="true" />
      <span>
        Designed &amp; Developed by{' '}
        <Link to="/about">Uyar Technologies</Link>
      </span>
    </div>
  );
}
