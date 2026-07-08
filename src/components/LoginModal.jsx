import { useState } from 'react';
import { signInWithPopup, signInWithCredential, GoogleAuthProvider } from 'firebase/auth';
import { auth, db } from '../lib/firebase';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { Capacitor } from '@capacitor/core';
import { GoogleAuth } from '@codetrix-studio/capacitor-google-auth';

export default function LoginModal({ isOpen, onClose, onSuccess }) {
  const [error, setError] = useState(null);
  
  if (!isOpen) return null;

  const handleGoogleLogin = async () => {
    try {
      setError(null);
      
      // If we are using dummy keys, this will fail gracefully and we simulate success
      if (import.meta.env.VITE_FIREBASE_API_KEY === undefined) {
         console.warn("Using Firebase Demo Mode: Authentication bypassed.");
         onSuccess({ uid: "demo-user", email: "demo@evolvedself.app", displayName: "Demo User" });
         return;
      }
      
      let user;

      if (Capacitor.isNativePlatform()) {
        GoogleAuth.initialize({
          clientId: '289537355191-a4ci9f4sc8lesun9gql5lj40b90pi0re.apps.googleusercontent.com',
          scopes: ['profile', 'email'],
          grantOfflineAccess: true,
        });
        const googleUser = await GoogleAuth.signIn();
        const credential = GoogleAuthProvider.credential(googleUser.authentication.idToken);
        const result = await signInWithCredential(auth, credential);
        user = result.user;
      } else {
        const provider = new GoogleAuthProvider();
        const result = await signInWithPopup(auth, provider);
        user = result.user;
      }

      // Check if user exists in DB, if not, create them with default preferences
      const userRef = doc(db, 'users', user.uid);
      const docSnap = await getDoc(userRef);
      
      if (!docSnap.exists()) {
        await setDoc(userRef, {
          email: user.email,
          name: user.displayName,
          mailerPreference: 'weekly', // Default setting
          joinedAt: new Date().toISOString()
        });
      }
      
      onSuccess(user);
    } catch (err) {
      console.error("Login Failed:", err);
      setError(`Login failed: ${err.message}`);
    }
  };

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
      backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)',
      display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000
    }}>
      <div className="glassmorphism" style={{ padding: '2rem', maxWidth: '400px', width: '90%', borderRadius: '16px', textAlign: 'center' }}>
        <h2 style={{ marginBottom: '1rem', color: '#38bdf8' }}>Unlock the Deep Dive</h2>
        <p style={{ marginBottom: '2rem', color: '#94a3b8' }}>
          Join 1,000+ others getting 1% better every day. Create a free account to read all 120 Deep Dives instantly.
        </p>
        
        {error && <p style={{ color: '#ef4444', marginBottom: '1rem', fontSize: '0.875rem' }}>{error}</p>}
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <button onClick={handleGoogleLogin} className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
            Continue with Google
          </button>
          <button onClick={onClose} className="btn-secondary" style={{ width: '100%', border: 'none', background: 'transparent', justifyContent: 'center' }}>
            Maybe Later
          </button>
        </div>
      </div>
    </div>
  );
}
