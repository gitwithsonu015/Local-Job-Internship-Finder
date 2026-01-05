import React, { useState, useEffect, useContext } from 'react';
import { adminAPI } from '../services/api';
import AuthContext from '../context/AuthContext';

const AdminDashboard = () => {
  const [employers, setEmployers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [stats, setStats] = useState({
    total: 0,
    verified: 0,
    unverified: 0,
  });

  const { user } = useContext(AuthContext);

  useEffect(() => {
    fetchEmployers();
  }, []);

  const fetchEmployers = async () => {
    try {
      const response = await adminAPI.getEmployers();
      setEmployers(response.data);

      // Calculate stats
      const newStats = {
        total: response.data.length,
        verified: response.data.filter(emp => emp.isVerified).length,
        unverified: response.data.filter(emp => !emp.isVerified).length,
      };
      setStats(newStats);
    } catch (err) {
      setError('Failed to fetch employers');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyEmployer = async (id) => {
    try {
      await adminAPI.verifyEmployer(id);
      fetchEmployers(); // Refresh the list
    } catch (err) {
      setError('Failed to verify employer');
    }
  };

  const handleRejectEmployer = async (id) => {
    try {
      await adminAPI.rejectEmployer(id);
      fetchEmployers(); // Refresh the list
    } catch (err) {
      setError('Failed to reject employer');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Admin Dashboard
        </h1>
        <p className="text-gray-600">Manage employers and platform settings</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white shadow-lg rounded-lg p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">T</span>
              </div>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Employers</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
          </div>
        </div>

        <div className="bg-white shadow-lg rounded-lg p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">V</span>
              </div>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Verified</p>
              <p className="text-2xl font-bold text-gray-900">{stats.verified}</p>
            </div>
          </div>
        </div>

        <div className="bg-white shadow-lg rounded-lg p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">U</span>
              </div>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Unverified</p>
              <p className="text-2xl font-bold text-gray-900">{stats.unverified}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Employers List */}
      <div className="bg-white shadow-lg rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">Employer Management</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {employers.map((employer) => (
            <div key={employer._id} className="px-6 py-4 hover:bg-gray-50">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-medium text-gray-900">
                    {employer.name}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {employer.email} • {employer.companyName || 'No company specified'}
                  </p>
                  <p className="text-sm text-gray-500">
                    Registered on {new Date(employer.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      employer.isVerified
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                    {employer.isVerified ? 'Verified' : 'Unverified'}
                  </span>
                  {!employer.isVerified && (
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleVerifyEmployer(employer._id)}
                        className="px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors duration-200"
                      >
                        Verify
                      </button>
                      <button
                        onClick={() => handleRejectEmployer(employer._id)}
                        className="px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors duration-200"
                      >
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
          {employers.length === 0 && (
            <div className="px-6 py-8 text-center">
              <p className="text-gray-500">No employers registered yet.</p>
            </div>
          )}
        </div>
      </div>

      {error && (
        <div className="mt-4 text-red-500 text-center">
          {error}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
