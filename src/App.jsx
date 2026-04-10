import { useAuth } from './hooks/useAuth';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import LoadingScreen from './components/LoadingScreen';
import Home from './components/Home';
import { useState, useEffect } from 'react'; // 👈 added useEffect

function App() {
  const { isAuthenticated, loading,view,setView } = useAuth();
  
  // 1. Initialize from localStorage so it remembers the page on refresh
  // const [view, setView] = useState(() => {
  //   return localStorage.getItem('currentView') || 'home';
  // });

  // 2. Save the view whenever it changes
  useEffect(() => {
    localStorage.setItem('currentView', view);
  }, [view]);

  if (loading) return <LoadingScreen />;

  if (!isAuthenticated) return <Login />;

  return (
    <div>
      {view === 'home' ? (
        <Home onProfileClick={() => setView('dash')} />
      ) : (
        <Dashboard onHomeClick={() => setView('home')} /> 
      )}
    </div>
  );
}

export default App;