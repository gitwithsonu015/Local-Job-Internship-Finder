import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { jobAPI, applicationAPI } from '../services/api';
import AuthContext from '../context/AuthContext';

const ApplyJob = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);
  const [error, setError] = useState('');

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
    setError('');

    try {
      await applicationAPI.applyForJob(id);
      setApplied(true);
      setTimeout(() => {
        navigate('/applications');
      }, 2000);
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

  if (error && !job) {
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

  if (applied) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-100 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8 text-center">
          <div>
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100">
              <svg className="h-6 w-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
              Application Submitted!
            </h2>
            <p className="mt-2 text-center text-sm text-gray-600">
              Your application for "{job.title}" has been successfully submitted.
            </p>
            <p className="mt-2 text-center text-sm text-gray-500">
              Redirecting to your applications...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white shadow-lg rounded-lg overflow-hidden">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-8 text-white">
          <h1 className="text-3xl font-bold mb-2">Apply for Job</h1>
          <p className="text-xl opacity-90">{job.title}</p>
          <p className="text-lg opacity-75">{job.companyName}</p>
        </div>

        <div className="px-6 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Job Details</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900">Position</h3>
                  <p className="text-gray-600">{job.title}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Company</h3>
                  <p className="text-gray-600">{job.companyName}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Location</h3>
                  <p className="text-gray-600">{job.location}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Type</h3>
                  <p className="text-gray-600 capitalize">{job.jobType}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Posted</h3>
                  <p className="text-gray-600">{new Date(job.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Job Description</h2>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">{job.description}</p>
            </div>
          </div>

          {user && user.role === 'student' && (
            <div className="mt-8 border-t pt-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Application</h2>
              <div className="bg-gray-50 rounded-lg p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Personal Information</h3>
                    <div className="space-y-2">
                      <p className="text-sm text-gray-600">
                        <span className="font-medium">Name:</span> {user.name}
                      </p>
                      <p className="text-sm text-gray-600">
                        <span className="font-medium">Email:</span> {user.email}
                      </p>
                      {user.location && (
                        <p className="text-sm text-gray-600">
                          <span className="font-medium">Location:</span> {user.location}
                        </p>
                      )}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Skills & Resume</h3>
                    <div className="space-y-2">
                      {user.skills && user.skills.length > 0 ? (
                        <div>
                          <p className="text-sm font-medium text-gray-600 mb-1">Skills:</p>
                          <div className="flex flex-wrap gap-2">
                            {user.skills.map((skill, index) => (
                              <span
                                key={index}
                                className="px-2 py-1 bg-indigo-100 text-indigo-800 rounded text-xs"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <p className="text-sm text-gray-600">No skills listed</p>
                      )}
                      {user.resume ? (
                        <p className="text-sm text-gray-600">
                          <span className="font-medium">Resume:</span>{' '}
                          <a
                            href={user.resume}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-indigo-600 hover:text-indigo-500"
                          >
                            View Resume
                          </a>
                        </p>
                      ) : (
                        <p className="text-sm text-gray-600">No resume uploaded</p>
                      )}
                    </div>
                  </div>
                </div>

                {error && (
                  <div className="mb-4 text-red-500 text-sm text-center">
                    {error}
                  </div>
                )}

                <button
                  onClick={handleApply}
                  disabled={applying}
                  className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {applying ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Submitting Application...
                    </>
                  ) : (
                    'Submit Application'
                  )}
                </button>
              </div>
            </div>
          )}

          {(!user || user.role !== 'student') && (
            <div className="mt-8 border-t pt-8 text-center">
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                <div className="text-yellow-800">
                  <svg className="mx-auto h-12 w-12 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                  <h3 className="mt-2 text-sm font-medium text-yellow-800">
                    {user ? 'Access Restricted' : 'Login Required'}
                  </h3>
                  <div className="mt-2 text-sm text-yellow-700">
                    <p>
                      {user
                        ? 'Only students can apply for jobs. Please log in with a student account.'
                        : 'You need to be logged in as a student to apply for this job.'
                      }
                    </p>
                  </div>
                  <div className="mt-4">
                    {user ? (
                      <button
                        onClick={() => navigate('/')}
                        className="px-4 py-2 bg-yellow-600 text-white rounded-md hover:bg-yellow-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500"
                      >
                        Go to Dashboard
                      </button>
                    ) : (
                      <button
                        onClick={() => navigate('/login')}
                        className="px-4 py-2 bg-yellow-600 text-white rounded-md hover:bg-yellow-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500"
                      >
                        Login
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ApplyJob;
