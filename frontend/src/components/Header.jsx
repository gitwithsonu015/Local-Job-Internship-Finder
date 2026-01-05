import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

const Header = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">
          Local Job Finder
        </Link>
        <nav className="flex items-center space-x-4">
          <Link to="/jobs" className="hover:text-blue-200">
            Jobs
          </Link>
          {user ? (
            <>
              {user.role === 'student' && (
                <>
                  <Link to="/student-dashboard" className="hover:text-blue-200">
                    Dashboard
                  </Link>
                  <Link to="/applications" className="hover:text-blue-200">
                    My Applications
                  </Link>
                </>
              )}
              {user.role === 'employer' && (
                <Link to="/employer-dashboard" className="hover:text-blue-200">
                  Dashboard
                </Link>
              )}
              {user.role === 'admin' && (
                <Link to="/admin-dashboard" className="hover:text-blue-200">
                  Admin
                </Link>
              )}
              <span className="text-sm">Welcome, {user.name}</span>
              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-blue-200">
                Login
              </Link>
              <Link to="/register" className="hover:text-blue-200">
                Register
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
