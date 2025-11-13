import React, { useState } from 'react';
import { Page } from '../types';

const LoginPage = ({ navigateTo, onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, you'd have validation and an API call here.
    console.log('Logging in with:', { email, password });
    
    // Create user object to pass back to parent
    const user = {
      email,
      name: email.split('@')[0], // Extract name from email as placeholder
    };
    
    onLoginSuccess(user);
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-5rem)] bg-secondary px-4">
      <div className="w-full max-w-md bg-white p-8 md:p-12 rounded-lg shadow-xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-serif font-bold text-primary">Welcome Back</h1>
          <p className="text-gray-600 mt-2">Sign in to continue your LuxeLane experience.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-accent focus:border-accent"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label htmlFor="password"className="block text-sm font-medium text-gray-700">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-accent focus:border-accent"
              placeholder="••••••••"
            />
          </div>
          <div>
            <button
              type="submit"
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-base font-medium text-primary bg-accent hover:bg-accent-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent-hover transition-colors"
            >
              Sign In
            </button>
          </div>
        </form>
        <div className="text-center mt-6">
          <p className="text-sm text-gray-600">
            Don't have an account?{' '}
            <a onClick={() => navigateTo(Page.Register)} className="font-medium text-accent-hover hover:text-accent cursor-pointer">
              Sign up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
