import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

function NotFound() {
  return (
    <div className="page-transition page-content" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', textAlign: 'center' }}>
      <Helmet>
        <title>404 Not Found | Evolved Self</title>
        <meta name="robots" content="noindex, follow" />
      </Helmet>
      <h1 style={{ fontSize: '4rem', marginBottom: '1rem', color: '#94a3b8' }}>404</h1>
      <h2 style={{ marginBottom: '2rem' }}>Oops! You've wandered off the path.</h2>
      <p style={{ color: '#94a3b8', maxWidth: '500px', marginBottom: '2rem' }}>
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>
      <Link to="/" className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
        <ArrowLeft size={18} />
        Return Home
      </Link>
    </div>
  );
}

export default NotFound;
