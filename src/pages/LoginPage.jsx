import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGmailAuth } from '../contexts/GmailAuthContext';

export default function LoginPage() {
  const { signIn, isAuthenticated } = useGmailAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // If already authenticated, redirect
  if (isAuthenticated) {
    navigate('/dashboard');
    return null;
  }

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError('');
    try {
      await signIn();
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Sign-in failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#0a0f18', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, position: 'relative', overflow: 'hidden', fontFamily: 'Inter, Outfit, sans-serif' }}>
      
      {/* Background Glow */}
      <div style={{ position: 'absolute', top: '20%', left: '20%', width: 450, height: 450, background: 'rgba(0,209,255,0.12)', borderRadius: '50%', filter: 'blur(90px)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '20%', right: '20%', width: 380, height: 380, background: 'rgba(189,0,255,0.12)', borderRadius: '50%', filter: 'blur(90px)', pointerEvents: 'none' }} />

      <div style={{ width: '100%', maxWidth: 420, position: 'relative' }}>
        
        {/* Card */}
        <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 28, padding: 48, backdropFilter: 'blur(16px)' }}>
          
          {/* Logo */}
          <div style={{ textAlign: 'center', marginBottom: 36 }}>
            <div style={{ width: 60, height: 60, borderRadius: 18, background: 'linear-gradient(135deg,#00d1ff,#bd00ff)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, margin: '0 auto 16px', boxShadow: '0 0 30px rgba(0,209,255,0.3)' }}>✉</div>
            <h1 style={{ fontSize: 26, fontWeight: 800, color: '#fff', margin: '0 0 8px', letterSpacing: -0.5 }}>InboxAI</h1>
            <p style={{ color: '#666', fontSize: 14, margin: 0, lineHeight: 1.6 }}>Connect your Gmail account to unlock<br />AI-powered email intelligence</p>
          </div>

          {/* Feature Pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginBottom: 36 }}>
            {['🧠 AI Categorization', '📊 Trend Analysis', '⚡ Smart Summaries', '🔒 Read-only Access'].map(f => (
              <span key={f} style={{ padding: '5px 12px', borderRadius: 20, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#aaa', fontSize: 12 }}>{f}</span>
            ))}
          </div>

          {/* Google Sign-In Button */}
          <button
            onClick={handleGoogleSignIn}
            disabled={loading}
            style={{
              width: '100%', padding: '14px 20px', borderRadius: 14, border: '1px solid rgba(255,255,255,0.15)',
              background: loading ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.07)',
              color: '#fff', fontWeight: 700, fontSize: 15, cursor: loading ? 'not-allowed' : 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12,
              transition: 'all 0.2s', opacity: loading ? 0.7 : 1,
            }}
            onMouseEnter={e => { if (!loading) e.currentTarget.style.background = 'rgba(255,255,255,0.12)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = loading ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.07)'; }}
          >
            {loading ? (
              <><Spinner />Connecting to Gmail...</>
            ) : (
              <><GoogleIcon /> Continue with Google</>
            )}
          </button>

          {error && (
            <div style={{ marginTop: 16, padding: '10px 14px', background: 'rgba(244,63,94,0.1)', border: '1px solid rgba(244,63,94,0.3)', borderRadius: 10, color: '#f87171', fontSize: 13, textAlign: 'center' }}>
              {error}
            </div>
          )}

          {/* Privacy Notice */}
          <p style={{ color: '#444', fontSize: 12, textAlign: 'center', marginTop: 24, lineHeight: 1.7, margin: '24px 0 0' }}>
            🔒 InboxAI requests <strong style={{ color: '#666' }}>read-only</strong> Gmail access.<br />
            Your emails are analyzed locally and never stored on our servers.
          </p>
        </div>

        {/* Pricing note below card */}
        <p style={{ textAlign: 'center', color: '#444', fontSize: 13, marginTop: 20 }}>
          Free tier available · Pro unlocks deeper AI analysis for <strong style={{ color: '#bd00ff' }}>$5/mo</strong>
        </p>
      </div>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
    </svg>
  );
}

function Spinner() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83">
        <animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur="0.8s" repeatCount="indefinite" />
      </path>
    </svg>
  );
}
