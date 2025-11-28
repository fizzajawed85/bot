import React, { useState } from 'react';
import { auth } from '../firebase/config';
import { sendPasswordResetEmail } from 'firebase/auth';
import { Link } from 'react-router-dom';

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
    <div className="flex items-center justify-center min-h-screen bg-es-bg dark:bg-es-bg-dark">
      <div className="w-full max-w-md p-6 rounded-xl shadow-es-md bg-es-card dark:bg-es-card-dark">
        <h2 className="text-2xl heading font-bold mb-4 text-rainbow-blue">Forgot Password</h2>
        {error && <p className="text-red-500 mb-2">{error}</p>}
        {message && <p className="text-green-500 mb-2">{message}</p>}
        <form onSubmit={handleReset} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email"
            className="p-2 rounded-lg border border-es-muted dark:border-es-muted-dark focus:outline-none"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit" className="bg-rainbow-green text-white p-2 rounded-lg hover:brightness-110 transition">
            Reset Password
          </button>
        </form>
        <p className="text-sm mt-3 text-es-text dark:text-es-text-dark">
          <Link to="/login" className="text-rainbow-blue font-semibold">Back to Login</Link>
        </p>
      </div>
    </div>
  );
}
