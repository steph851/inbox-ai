import React, { createContext, useContext, useState, useCallback } from 'react';

const CLIENT_ID = '693562205597-ka4i442bv9em0qq5e38l673ficbnvnj2.apps.googleusercontent.com';
const SCOPES = 'https://www.googleapis.com/auth/gmail.readonly';

const GmailAuthContext = createContext(undefined);

export const GmailAuthProvider = ({ children }) => {
  const [accessToken, setAccessToken] = useState(() => sessionStorage.getItem('gmail_token') || null);
  const [userProfile, setUserProfile] = useState(() => {
    const p = sessionStorage.getItem('gmail_profile');
    return p ? JSON.parse(p) : null;
  });
  const [tier, setTier] = useState(() => sessionStorage.getItem('user_tier') || 'free');

  const signIn = useCallback(() => {
    return new Promise((resolve, reject) => {
      if (!window.google) {
        reject(new Error('Google Identity Services not loaded yet. Please refresh and try again.'));
        return;
      }

      const tokenClient = window.google.accounts.oauth2.initTokenClient({
        client_id: CLIENT_ID,
        scope: SCOPES,
        callback: async (tokenResponse) => {
          if (tokenResponse.error) {
            reject(new Error(tokenResponse.error));
            return;
          }

          const token = tokenResponse.access_token;
          sessionStorage.setItem('gmail_token', token);
          setAccessToken(token);

          // Fetch user profile
          try {
            const res = await fetch('https://www.googleapis.com/gmail/v1/users/me/profile', {
              headers: { Authorization: `Bearer ${token}` },
            });
            const profile = await res.json();
            sessionStorage.setItem('gmail_profile', JSON.stringify(profile));
            setUserProfile(profile);
            resolve({ token, profile });
          } catch (err) {
            reject(err);
          }
        },
      });

      tokenClient.requestAccessToken({ prompt: 'consent' });
    });
  }, []);

  const signOut = useCallback(() => {
    if (accessToken && window.google) {
      window.google.accounts.oauth2.revoke(accessToken);
    }
    sessionStorage.removeItem('gmail_token');
    sessionStorage.removeItem('gmail_profile');
    sessionStorage.removeItem('user_tier');
    setAccessToken(null);
    setUserProfile(null);
    setTier('free');
  }, [accessToken]);

  const upgradeToPro = useCallback(() => {
    sessionStorage.setItem('user_tier', 'pro');
    setTier('pro');
  }, []);

  return (
    <GmailAuthContext.Provider value={{
      accessToken,
      userProfile,
      tier,
      isAuthenticated: !!accessToken,
      signIn,
      signOut,
      upgradeToPro,
    }}>
      {children}
    </GmailAuthContext.Provider>
  );
};

export const useGmailAuth = () => {
  const ctx = useContext(GmailAuthContext);
  if (!ctx) throw new Error('useGmailAuth must be used within GmailAuthProvider');
  return ctx;
};
