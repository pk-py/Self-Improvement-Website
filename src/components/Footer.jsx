import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer>
      <div className="footer-content">
        <h2>Evolved Self</h2>
        <p>Dedicated to helping you grow every single day.</p>
        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/topics">Topics</Link>
          <Link to="/habits">Habits</Link>
          <Link to="/tools">Tools</Link>
          <Link to="/library">Library</Link>
          <Link to="/about">About</Link>
        </div>
        <p className="footer-copy">&copy; 2026 Evolved Self. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
