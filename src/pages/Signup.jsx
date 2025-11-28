import React, { useState } from 'react';
import { auth } from '../firebase/config';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { useNavigate, Link } from 'react-router-dom';

export default function Signup() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-es-bg dark:bg-es-bg-dark">
      <div className="w-full max-w-md p-6 rounded-xl shadow-es-md bg-es-card dark:bg-es-card-dark">
        <h2 className="text-2xl heading font-bold mb-4 text-rainbow-blue">Sign Up</h2>
        {error && <p className="text-red-500 mb-2">{error}</p>}
        <form onSubmit={handleSignup} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email"
            className="p-2 rounded-lg border border-es-muted dark:border-es-muted-dark focus:outline-none"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="p-2 rounded-lg border border-es-muted dark:border-es-muted-dark focus:outline-none"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="bg-rainbow-green text-white p-2 rounded-lg hover:brightness-110 transition">
            Sign Up
          </button>
        </form>
        <p className="text-sm mt-3 text-es-text dark:text-es-text-dark">
          Already have an account? <Link to="/login" className="text-rainbow-blue font-semibold">Login</Link>
        </p>
      </div>
    </div>
  );
}
