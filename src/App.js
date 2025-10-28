import React, { useState, useEffect } from 'react';
import StarBackground from './components/StarBackground';
import FloatingParticles from './components/FloatingParticles';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import DashboardPage from './pages/DashboardPage';

const App = () => {
  const [currentPage, setCurrentPage] = useState('login');
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = () => {
    try {
      const result = localStorage.getItem('birthday-users');
      if (result) {
        setUsers(JSON.parse(result));
      }
    } catch (error) {
      console.log('No existing users found');
    } finally {
      setLoading(false);
    }
  };

  const saveUsers = (updatedUsers) => {
    try {
      localStorage.setItem('birthday-users', JSON.stringify(updatedUsers));
    } catch (error) {
      console.error('Failed to save users:', error);
    }
  };

  const handleSignup = (name, email, password, birthdate) => {
    if (users[email]) {
      alert('Email already exists!');
      return;
    }

    const newUsers = { ...users, [email]: { name, email, password, birthdate } };
    setUsers(newUsers);
    saveUsers(newUsers);
    setCurrentUser(newUsers[email]);
    setCurrentPage('dashboard');
  };

  const handleLogin = (email, password) => {
    const user = users[email];

    if (!user) {
      alert('User not found!');
      return;
    }

    if (user.password !== password) {
      alert('Incorrect password!');
      return;
    }

    setCurrentUser(user);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentPage('login');
  };

  const handleClearAllData = () => {
    if (window.confirm('Are you sure you want to clear all user data? This cannot be undone.')) {
      localStorage.removeItem('birthday-users');
      setUsers({});
      setCurrentUser(null);
      setCurrentPage('login');
    }
  };

  if (loading) {
    return (
      <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-indigo-950 via-purple-900 to-pink-900 flex items-center justify-center">
        <div className="text-white text-2xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-indigo-950 via-purple-900 to-pink-900">
      <StarBackground />
      <FloatingParticles />

      {currentPage === 'login' && (
        <LoginPage onLogin={handleLogin} onSwitchToSignup={() => setCurrentPage('signup')} />
      )}
      
      {currentPage === 'signup' && (
        <SignupPage onSignup={handleSignup} onSwitchToLogin={() => setCurrentPage('login')} />
      )}
      
      {currentPage === 'dashboard' && currentUser && (
        <DashboardPage user={currentUser} onLogout={handleLogout} onClearAllData={handleClearAllData} />
      )}
    </div>
  );
};

export default App;
