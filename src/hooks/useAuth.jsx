import { useContext, createContext, useState, useEffect } from "react";
import { fetchGoogleProfile } from "../api/auth";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // ← starts true on mount
  const [view, setView] = useState(() => {
    return localStorage.getItem('currentView') || 'home';
  });

  // Restore user from localStorage on initial load
  useEffect(() => {
    const savedUser = localStorage.getItem('app_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false); // ← done checking storage
  }, []);

  const handleLogin = async (tokenResponse) => {
    setLoading(true); // ← show loader during API call
    try {
      const profile = await fetchGoogleProfile(tokenResponse.access_token);
      setUser(profile);
      localStorage.setItem('app_user', JSON.stringify(profile));
    } catch (error) {
      console.error("Login failed:", error);
    } finally {
      setLoading(false); // ← always hide loader when done
    }
  };

  const handleLogout = () => {
    setView('home');
    setUser(null);
    localStorage.removeItem('app_user');
  };

  return (
    <AuthContext.Provider value={{
      view,
      setView,
      user,
      loading,
      handleLogin,
      handleLogout,
      isAuthenticated: !!user
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);