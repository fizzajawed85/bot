// src/pages/Login.jsx
import React, { useState } from 'react';
import { auth, provider } from '../firebase/config';
import { signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import { useNavigate, Link } from 'react-router-dom';
import { FcGoogle } from 'react-icons/fc';
import { Eye, EyeOff } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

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
    <div className="flex items-center justify-center min-h-screen bg-white">
      <div className="w-full max-w-md p-8 rounded-2xl shadow-xl 
                      bg-gradient-to-br from-pink-200 via-cyan-100 to-gray-300">
        {/* Main Heading */}
        <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-4">
          Welcome Back
        </h2>

        {/* Google Login */}
        <button
          onClick={handleGoogleLogin}
          className="mb-6 w-full flex items-center justify-center gap-2 py-3 rounded-lg border border-gray-300 hover:bg-gray-100 transition shadow-sm"
        >
          <FcGoogle size={22} /> Continue with Google
        </button>

        {/* Error */}
        {error && <p className="text-red-500 mb-4 text-center">{error}</p>}

        {/* Form */}
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          {/* Email */}
          <div className="flex flex-col">
            <label className="text-gray-700 font-medium mb-1">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-200 transition"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div className="relative flex flex-col">
            <label className="text-gray-700 font-medium mb-1">Password</label>
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-200 transition pr-10"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              className="absolute right-4 top-12  transform -translate-y-1/3 text-gray-500"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="bg-pink-500 hover:bg-red-400 text-white font-semibold py-3 rounded-lg shadow-md transition mt-2"
          >
            Login
          </button>
        </form>

        {/* Links */}
        <div className="mt-5 flex flex-col items-center gap-2 text-sm">
          <p className="text-gray-700">
            Don't have an account?{' '}
            <Link to="/signup" className="text-cyan-500 font-semibold hover:underline">
              Sign up
            </Link>
          </p>
          <p className="text-gray-700">
            <Link to="/forgot-password" className="text-pink-500 font-semibold hover:underline">
              Forgot Password?
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
