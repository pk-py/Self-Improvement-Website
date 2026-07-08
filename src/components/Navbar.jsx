import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, User } from 'lucide-react';
import { auth } from '../lib/firebase';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((u) => {
      setUser(u);
    });
    return () => unsubscribe();
  }, []);

  const links = [
    { to: '/', label: 'Home' },
    { to: '/topics', label: 'Topics' },
    { to: '/habits', label: 'Habits' },
    { to: '/tools', label: 'Tools' },
    { to: '/library', label: 'Library' },
    { to: '/about', label: 'About' },
  ];

  return (
    <nav className="navbar">
      <div className="logo-container">
        <Link to="/" className="logo">Evolved Self</Link>
        <span className="tagline">Mind | Body | Soul</span>
      </div>
      <ul className={`nav-links ${isOpen ? 'nav-open' : ''}`}>
        {links.map((link) => (
          <li key={link.to}>
            <Link
              to={link.to}
              className={location.pathname === link.to ? 'nav-active' : ''}
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          </li>
        ))}
        {user && (
          <li>
            <Link
              to="/account"
              className={location.pathname === '/account' ? 'nav-active' : ''}
              onClick={() => setIsOpen(false)}
              style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#38bdf8' }}
            >
              <User size={16} /> Account
            </Link>
          </li>
        )}
      </ul>
      <button
        className="hamburger"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
    </nav>
  );
}

export default Navbar;
