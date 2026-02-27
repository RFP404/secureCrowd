import React, { useState } from 'react';
import { useAuthStore } from '../context/store';
import { Button } from './UI';

export const Header: React.FC = () => {
  const { user, logout } = useAuthStore();
  const [showMenu, setShowMenu] = useState(false);

  return (
    <header className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold">🏟️ SecureCrowd</h1>
        </div>

        <div className="flex items-center gap-4">
          {user && (
            <div className="flex items-center gap-3">
              <span className="text-sm">
                {user.firstName} {user.lastName}
              </span>
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center"
              >
                {user.firstName.charAt(0)}
              </button>

              {showMenu && (
                <div className="absolute top-16 right-4 bg-white text-gray-800 rounded-lg shadow-lg overflow-hidden z-50">
                  <button
                    onClick={() => {
                      logout();
                      setShowMenu(false);
                    }}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
