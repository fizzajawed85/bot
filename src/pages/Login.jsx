import React, { useState } from 'react';
import { auth, provider } from '../firebase/config';
import { signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import { useNavigate, Link } from 'react-router-dom';
import { FcGoogle } from 'react-icons/fc';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, provider);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-es-bg dark:bg-es-bg-dark">
      <div className="w-full max-w-md p-6 rounded-xl shadow-es-md bg-es-card dark:bg-es-card-dark">
        <h2 className="text-2xl heading font-bold mb-4 text-rainbow-blue">Login</h2>
        {error && <p className="text-red-500 mb-2">{error}</p>}
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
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
            Login
          </button>
        </form>
        <button
          onClick={handleGoogleLogin}
          className="mt-3 flex items-center justify-center gap-2 border border-es-muted dark:border-es-muted-dark rounded-lg p-2 hover:bg-es-accent transition w-full"
        >
          <FcGoogle size={20} /> Continue with Google
        </button>
        <p className="text-sm mt-3 text-es-text dark:text-es-text-dark">
          Don't have an account? <Link to="/signup" className="text-rainbow-blue font-semibold">Sign up</Link>
        </p>
        <p className="text-sm mt-1 text-es-text dark:text-es-text-dark">
          <Link to="/forgot-password" className="text-rainbow-red font-semibold">Forgot Password?</Link>
        </p>
      </div>
    </div>
  );
}
