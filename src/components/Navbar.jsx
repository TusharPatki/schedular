import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ADMIN_EMAILS = ['vaibhav@yaper.co', 'raghav@yaper.co', 'tushar@yaper.co'];

export default function Navbar() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const isAdmin = user && ADMIN_EMAILS.includes(user.email);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-blue-600">Meetup Scheduler</h1>
        <div className="flex items-center gap-4">
          {user && (
            <>
              {isAdmin && (
                <button
                  onClick={() => navigate('/admin')}
                  className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition"
                >
                  Admin
                </button>
              )}
              <button
                onClick={handleLogout}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
