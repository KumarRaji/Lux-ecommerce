import React from 'react';
import { Page } from '../types';

const UserProfilePage = ({ user, navigateTo, onLogout }) => {
  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-5rem)] bg-secondary px-4">
        <div className="w-full max-w-md bg-white p-8 md:p-12 rounded-lg shadow-xl text-center">
          <h1 className="text-2xl font-serif font-bold text-primary mb-4">No User Data</h1>
          <p className="text-gray-600 mb-6">Please log in again to view your profile.</p>
          <button
            onClick={() => navigateTo(Page.Login)}
            className="bg-accent text-primary font-bold py-3 px-8 rounded-md hover:bg-accent-hover transition-colors"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-2xl mx-auto">
        {/* Profile Card */}
        <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
          <div className="text-center mb-8">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-accent to-accent-hover mx-auto mb-6 flex items-center justify-center">
              <span className="text-4xl font-bold text-white">
                {user.name?.charAt(0)?.toUpperCase() || 'U'}
              </span>
            </div>
            <h1 className="text-4xl font-serif font-bold text-primary mb-2">{user.name}</h1>
            <p className="text-gray-600">Welcome to your LuxeLane profile</p>
          </div>

          {/* Profile Information */}
          <div className="space-y-6 mb-8">
            <div className="border-b border-gray-200 pb-4">
              <h2 className="text-sm font-semibold text-gray-600 uppercase tracking-wider mb-2">Email Address</h2>
              <p className="text-lg text-primary font-medium">{user.email}</p>
            </div>

            <div className="border-b border-gray-200 pb-4">
              <h2 className="text-sm font-semibold text-gray-600 uppercase tracking-wider mb-2">Age</h2>
              <p className="text-lg text-primary font-medium">{user.age || 'Not provided'}</p>
            </div>

            <div className="border-b border-gray-200 pb-4">
              <h2 className="text-sm font-semibold text-gray-600 uppercase tracking-wider mb-2">Member Since</h2>
              <p className="text-lg text-primary font-medium">
                {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => navigateTo(Page.Products)}
              className="flex-1 bg-primary text-white font-bold py-3 px-6 rounded-md hover:bg-primary/90 transition-colors"
            >
              Continue Shopping
            </button>
            <button
              onClick={() => {
                onLogout();
                navigateTo(Page.Home);
              }}
              className="flex-1 bg-red-600 text-white font-bold py-3 px-6 rounded-md hover:bg-red-700 transition-colors"
            >
              Sign Out
            </button>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-8 bg-secondary rounded-lg p-6 text-center">
          <h3 className="text-lg font-semibold text-primary mb-2">Account Options</h3>
          <p className="text-gray-600">
            Edit profile, manage orders, and view account settings coming soon
          </p>
        </div>
      </div>
    </div>
  );
};

export default UserProfilePage;
