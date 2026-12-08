import { NavLink, Outlet } from 'react-router-dom';
import { houseDisclaimer } from '../data/lots';

const navItems = [
  { to: '/', label: 'Spring Evening Sale' },
  { to: '/lots', label: 'Catalogue' },
  { to: '/artwork', label: 'Print Room' },
  { to: '/about', label: 'The House' },
  { to: '/conditions-of-sale', label: 'Conditions of Sale' },
  { to: '/contact', label: 'Contact' },
];

export function SiteLayout() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="header-border" />
        <div className="site-header__inner">
          <NavLink className="brand" to="/">
            <span className="brand__eyebrow">Ptolemy &amp; Partners</span>
            <span className="brand__title">Fine Antiquities</span>
            <span className="brand__subtitle">Private Sales, Public Alarm</span>
          </NavLink>

          <nav className="site-nav" aria-label="Primary">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                className={({ isActive }) =>
                  `site-nav__link${isActive ? ' is-active' : ''}`
                }
                to={item.to}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="site-footer__grid">
          <div>
            <p className="footer-heading">Catalogue Advisory</p>
            <p>{houseDisclaimer}</p>
          </div>
          <div>
            <p className="footer-heading">Client Services</p>
            <p>Condition reports, freight advice, and discreet laughter available on request.</p>
          </div>
          <div>
            <p className="footer-heading">House Motto</p>
            <p>Plausibility is a tool, not a prison.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
