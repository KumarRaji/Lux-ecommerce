import React, { useState } from 'react';
import { Page } from '../types';

const RegisterPage = ({ navigateTo, onRegisterSuccess }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [age, setAge] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, you'd have validation and an API call here.
    // Basic client-side validation for age
    const numericAge = Number(age);
    if (Number.isNaN(numericAge) || numericAge <= 0 || numericAge > 120) {
      // You might want to show a user-facing error; for now log and prevent submission
      console.warn('Invalid age provided:', age);
      return;
    }

    console.log('Registering with:', { name, email, password, age: numericAge });
    
    // Create user object to pass back to parent
    const user = {
      name,
      email,
      age: numericAge,
    };
    
    onRegisterSuccess(user);
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-5rem)] bg-secondary px-4 py-8">
      <div className="w-full max-w-md bg-white p-8 md:p-12 rounded-lg shadow-xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-serif font-bold text-primary">Create an Account</h1>
          <p className="text-gray-600 mt-2">Join the LuxeLane family today.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-accent focus:border-accent"
              placeholder="John Doe"
            />
          </div>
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
              placeholder="Create a strong password"
            />
          </div>

          <div>
            <label htmlFor="age" className="block text-sm font-medium text-gray-700">Age</label>
            <input
              type="number"
              id="age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              required
              min="1"
              max="120"
              className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-accent focus:border-accent"
              placeholder="e.g. 30"
            />
          </div>
          <div>
            <button
              type="submit"
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-base font-medium text-primary bg-accent hover:bg-accent-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent-hover transition-colors"
            >
              Create Account
            </button>
          </div>
        </form>
        <div className="text-center mt-6">
          <p className="text-sm text-gray-600">
            Already have an account?{' '}
            <a onClick={() => navigateTo(Page.Login)} className="font-medium text-accent-hover hover:text-accent cursor-pointer">
              Sign in
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
