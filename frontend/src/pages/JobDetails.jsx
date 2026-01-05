import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { jobAPI, applicationAPI } from '../services/api';
import AuthContext from '../context/AuthContext';

const JobDetails = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);

  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    fetchJob();
  }, [id]);

  const fetchJob = async () => {
    try {
      const response = await jobAPI.getJob(id);
      setJob(response.data);
    } catch (err) {
      setError('Failed to fetch job details');
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (user.role !== 'student') {
      setError('Only students can apply for jobs');
      return;
    }

    setApplying(true);
    try {
      await applicationAPI.applyForJob(id);
      setApplied(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to apply for job');
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-red-500 text-xl">
        {error}
      </div>
    );
  }

  if (!job) {
    return (
      <div className="text-center text-gray-500 text-xl">
        Job not found
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white shadow-lg rounded-lg overflow-hidden">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-8 text-white">
          <h1 className="text-3xl font-bold mb-2">{job.title}</h1>
          <p className="text-xl opacity-90">{job.companyName}</p>
          <div className="flex items-center mt-4">
            <span className={`px-3 py-1 rounded-full text-sm font-medium mr-4 ${
              job.jobType === 'internship' ? 'bg-green-500' :
              job.jobType === 'part-time' ? 'bg-blue-500' :
              'bg-purple-500'
            }`}>
              {job.jobType}
            </span>
            <div className="flex items-center">
              <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {job.location}
            </div>
          </div>
        </div>

        <div className="px-6 py-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Job Description</h2>
            <p className="text-gray-700 leading-relaxed whitespace-pre-line">{job.description}</p>
          </div>

          <div className="border-t pt-8">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
              <div className="mb-4 sm:mb-0">
                <p className="text-sm text-gray-500">
                  Posted by {job.employer?.name || 'Unknown'} • {new Date(job.createdAt).toLocaleDateString()}
                </p>
              </div>
              <div className="flex space-x-4">
                {user && user.role === 'student' && (
                  <button
                    onClick={handleApply}
                    disabled={applying || applied}
                    className={`px-6 py-3 rounded-lg font-medium transition-colors duration-200 ${
                      applied
                        ? 'bg-green-500 text-white cursor-not-allowed'
                        : 'bg-indigo-600 text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500'
                    }`}
                  >
                    {applying ? 'Applying...' : applied ? 'Applied' : 'Apply Now'}
                  </button>
                )}
                {!user && (
                  <Link
                    to="/login"
                    className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
                  >
                    Login to Apply
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 text-center">
        <Link
          to="/jobs"
          className="text-indigo-600 hover:text-indigo-500 font-medium"
        >
          ← Back to all jobs
        </Link>
      </div>
    </div>
  );
};

export default JobDetails;
