import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Home from './pages/Home';

function App() {
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    localStorage.removeItem('campusUser');
  }, []);

  const handleLoginSuccess = (user) => {
    // 🔥 FIXED: Save session data so it survives page refrshes
    localStorage.setItem('campusUser', JSON.stringify(user));
    setCurrentUser(user);
  };

  const handleLogout = () => {
    // 🔥 FIXED: Wipe cache on explicit logout
    localStorage.removeItem('campusUser');
    setCurrentUser(null);
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route 
          path="/login" 
          element={
            currentUser ? <Navigate to="/dashboard" /> : <Login onLoginSuccess={handleLoginSuccess} />
          } 
        />

        <Route 
          path="/dashboard" 
          element={
            currentUser ? (
              <Home user={currentUser} onLogout={handleLogout} />
            ) : (
              <Navigate to="/login" />
            )
          } 
        />

        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;