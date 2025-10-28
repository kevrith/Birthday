import React, { useState } from 'react';
import { Gift } from 'lucide-react';

const SignupPage = ({ onSignup, onSwitchToLogin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [birthdate, setBirthdate] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = () => {
    setError('');
    if (!name || !email || !password || !birthdate) {
      setError('Please fill in all fields');
      return;
    }

    const selectedDate = new Date(birthdate);
    if (selectedDate > new Date()) {
      setError('Birthdate cannot be in the future');
      return;
    }

    onSignup(name, email, password, birthdate);
  };

  return (
    <div className="relative z-10 flex items-center justify-center h-full px-4 py-8">
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-2xl border border-white/20 max-w-md w-full">
        <div className="text-center mb-8">
          <Gift className="w-16 h-16 text-pink-300 mx-auto mb-4 animate-bounce" />
          <h2 className="text-4xl font-bold text-white mb-2">Join Us</h2>
          <p className="text-purple-200">Create your account</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-white mb-2">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-400"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label className="block text-white mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-400"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label className="block text-white mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-400"
              placeholder="••••••••"
            />
          </div>

          <div>
            <label className="block text-white mb-2">Date of Birth</label>
            <input
              type="date"
              value={birthdate}
              onChange={(e) => setBirthdate(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none focus:ring-2 focus:ring-purple-400"
              max={new Date().toISOString().split('T')[0]}
            />
          </div>

          {error && (
            <div className="bg-red-500/20 border border-red-400 text-red-200 px-4 py-2 rounded-lg">
              {error}
            </div>
          )}

          <button
            onClick={handleSubmit}
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all transform hover:scale-105"
          >
            Sign Up
          </button>
        </div>

        <p className="text-center text-purple-200 mt-6">
          Already have an account?{' '}
          <button onClick={onSwitchToLogin} className="text-yellow-300 font-semibold hover:underline">
            Login
          </button>
        </p>
      </div>
    </div>
  );
};

export default SignupPage;