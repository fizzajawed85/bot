// src/pages/ForgotPassword.jsx
import React, { useState } from 'react';
import { auth } from '../firebase/config';
import { sendPasswordResetEmail } from 'firebase/auth';
import { Link } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleReset = async (e) => {
    e.preventDefault();
    try {
      await sendPasswordResetEmail(auth, email);
      setMessage('Password reset email sent!');
      setError('');
    } catch (err) {
      setError(err.message);
      setMessage('');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <div className="w-full max-w-md p-8 rounded-2xl shadow-xl 
                      bg-gradient-to-br from-pink-200 via-cyan-100 to-gray-300">
        {/* Heading */}
        <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-6">
          Forgot Password
        </h2>

        {/* Messages */}
        {error && <p className="text-red-500 mb-4 text-center">{error}</p>}
        {message && <p className="text-green-500 mb-4 text-center">{message}</p>}

        {/* Form */}
        <form onSubmit={handleReset} className="flex flex-col gap-4">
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

          <button
            type="submit"
            className="bg-pink-500 hover:bg-red-400 text-white font-semibold py-3 rounded-lg shadow-md transition mt-2"
          >
            Reset Password
          </button>
        </form>

        {/* Back to Login */}
        <div className="mt-5 flex flex-col items-center gap-2 text-sm">
          <p className="text-gray-700">
            <Link to="/login" className="text-cyan-500 font-semibold hover:underline">
              Back to Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
