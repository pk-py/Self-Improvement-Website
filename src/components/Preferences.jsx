import { useState, useEffect } from 'react';
import { doc, updateDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';

export default function Preferences({ user }) {
  const [pref, setPref] = useState('weekly');
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!user || user.uid === 'demo-user') return;
    
    const fetchPref = async () => {
      try {
        const userRef = doc(db, 'users', user.uid);
        const docSnap = await getDoc(userRef);
        if (docSnap.exists() && docSnap.data().mailerPreference) {
          setPref(docSnap.data().mailerPreference);
        }
      } catch (err) {
        console.error("Could not fetch preferences:", err);
      }
    };
    fetchPref();
  }, [user]);
  
  const savePreference = async (newPref) => {
    setPref(newPref);
    setLoading(true);
    setSaved(false);
    
    if (user && user.uid !== 'demo-user') {
      try {
        const userRef = doc(db, 'users', user.uid);
        await updateDoc(userRef, { mailerPreference: newPref });
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
      } catch (err) {
        console.error("Could not save preferences:", err);
      }
    } else {
       // Demo mode
       setTimeout(() => { setLoading(false); setSaved(true); setTimeout(() => setSaved(false), 2000); }, 500);
    }
    setLoading(false);
  };

  return (
    <div className="glassmorphism" style={{ padding: '2rem', borderRadius: '16px', marginTop: '2rem' }}>
      <h3 style={{ marginBottom: '1rem', color: '#f8fafc' }}>Email Newsletter Frequency</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', color: '#cbd5e1' }}>
          <input type="radio" checked={pref === 'daily'} onChange={() => savePreference('daily')} />
          Daily (Quote & 1-min summary)
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', color: '#cbd5e1' }}>
          <input type="radio" checked={pref === 'weekly'} onChange={() => savePreference('weekly')} />
          Weekly (Sunday Digest)
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', color: '#cbd5e1' }}>
          <input type="radio" checked={pref === 'monthly'} onChange={() => savePreference('monthly')} />
          Monthly (Best Deep Dive)
        </label>
        <div style={{ height: '1px', background: 'rgba(255,255,255,0.1)', margin: '0.5rem 0' }}></div>
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', color: '#ef4444' }}>
          <input type="radio" checked={pref === 'none'} onChange={() => savePreference('none')} />
          Unsubscribe (No emails)
        </label>
      </div>
      
      <div style={{ marginTop: '1rem', height: '20px' }}>
         {loading && <span style={{ color: '#94a3b8', fontSize: '0.875rem' }}>Saving...</span>}
         {saved && <span style={{ color: '#10b981', fontSize: '0.875rem' }}>Preferences saved successfully!</span>}
      </div>
    </div>
  );
}
