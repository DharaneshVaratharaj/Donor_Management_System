import React from 'react';
import { AuthContext } from './authContext.js';

function getStoredAuthSession() {
  if (typeof window === 'undefined') {
    return { username: '', role: '', token: '' };
  }

  try {
    const stored = window.localStorage.getItem('donor-management-auth');
    if (!stored) {
      return { username: '', role: '', token: '' };
    }

    const parsed = JSON.parse(stored);
    return parsed && typeof parsed === 'object'
      ? {
          username: parsed.username || '',
          role: parsed.role || '',
          token: parsed.token || '',
        }
      : { username: '', role: '', token: '' };
  } catch {
    return { username: '', role: '', token: '' };
  }
}

export function AuthProvider({ children }) {
  const [authSession, setAuthSession] = React.useState(getStoredAuthSession);

  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('donor-management-auth', JSON.stringify(authSession));
    }
  }, [authSession]);

  const value = React.useMemo(() => ({ authSession, setAuthSession }), [authSession]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

