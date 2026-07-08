import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { auth } from '../lib/firebase';
import { signOut } from 'firebase/auth';
import Preferences from '../components/Preferences';
import { LogOut, User } from 'lucide-react';

export default function Account() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((u) => {
      setUser(u);
      setLoading(false);
      if (!u) {
        navigate('/');
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      navigate('/');
    } catch (error) {
      console.error("Error signing out", error);
    }
  };

  if (loading || !user) {
    return <div className="page-transition page-content"><div className="page-header"><p>Loading...</p></div></div>;
  }

  return (
    <div className="page-transition page-content">
      <Helmet>
        <title>Account & Settings | Evolved Self</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1><User size={28} style={{ marginRight: '10px', verticalAlign: 'middle' }} />My Account</h1>
          <p>Logged in as <strong>{user.email}</strong></p>
        </div>
        <button className="btn-secondary" onClick={handleSignOut} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <LogOut size={16} /> Sign Out
        </button>
      </div>

      <Preferences user={user} />
    </div>
  );
}
