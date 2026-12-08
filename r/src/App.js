import { useState, useEffect } from 'react';

import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './Firebase/firebase';
import Login from './pages/Login';

import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      (currentUser) => {
        setUser(currentUser);
        setCheckingAuth(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await auth.signOut();
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  if (checkingAuth) {
    return <h2 className="loading"> Loading....</h2>;
  }

  if (!user) {
    return <Login />;
  }

  return (
    <div className="dashboard">
      <h1>Welcome, {user.displayName}!</h1>

      <img
        src={user.photoURL}
        alt="Profile"
        className="profile-picture"
      />
    <p>Email: {user.email}</p>

      <button 
      className="logout-btn"
      onClick={handleLogout}
      >
        Logout
      </button>
    </div>
  );
}

export default App;