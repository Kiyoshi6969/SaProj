import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './index.css';

const API_URL = 'http://localhost:5000/api/jobs';

function App() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    location: '',
    description: '',
    requirements: '',
    salary: '',
    employment_type: ''
  });

  // Fetch all jobs
  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setJobs(response.data.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch jobs. Make sure the backend server is running.');
      console.error('Error fetching jobs:', err);
    } finally {
      setLoading(false);
    }
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle form submission (Create or Update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    try {
      if (editingJob) {
        // Update existing job
        await axios.put(`${API_URL}/${editingJob.id}`, formData);
        setSuccess('Job updated successfully!');
      } else {
        // Create new job
        await axios.post(API_URL, formData);
        setSuccess('Job created successfully!');
      }

      // Reset form and refresh jobs list
      resetForm();
      fetchJobs();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save job. Please try again.');
      console.error('Error saving job:', err);
    }
  };

  // Handle edit button click
  const handleEdit = (job) => {
    setEditingJob(job);
    setFormData({
      title: job.title,
      company: job.company,
      location: job.location,
      description: job.description,
      requirements: job.requirements || '',
      salary: job.salary || '',
      employment_type: job.employment_type || ''
    });
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle delete button click
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this job posting?')) {
      return;
    }

    try {
      await axios.delete(`${API_URL}/${id}`);
      setSuccess('Job deleted successfully!');
      fetchJobs();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete job. Please try again.');
      console.error('Error deleting job:', err);
    }
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      title: '',
      company: '',
      location: '',
      description: '',
      requirements: '',
      salary: '',
      employment_type: ''
    });
    setEditingJob(null);
    setShowForm(false);
  };

  return (
    <div className="App">
      <header className="header">
        <div className="container">
          <h1>💼 Job Posting Manager</h1>
          <p>Create, view, update, and delete job postings</p>
        </div>
      </header>

      <div className="container">
        {/* Success/Error Messages */}
        {error && <div className="error">{error}</div>}
        {success && <div className="success">{success}</div>}

        {/* Add/Edit Job Form */}
        <div style={{ marginBottom: '20px' }}>
          {!showForm ? (
            <button className="btn btn-primary" onClick={() => setShowForm(true)}>
              ➕ Add New Job Posting
            </button>
          ) : (
            <div className="form-container">
              <h2>{editingJob ? '✏️ Edit Job Posting' : '➕ Add New Job Posting'}</h2>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="title">Job Title *</label>
                  <input
                    type="text"
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    required
                    placeholder="e.g., Senior Software Engineer"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="company">Company Name *</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    required
                    placeholder="e.g., Tech Corp"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="location">Location *</label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    required
                    placeholder="e.g., New York, NY or Remote"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="description">Job Description *</label>
                  <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    required
                    placeholder="Describe the job role and responsibilities..."
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="requirements">Requirements</label>
                  <textarea
                    id="requirements"
                    name="requirements"
                    value={formData.requirements}
                    onChange={handleInputChange}
                    placeholder="List the required skills and qualifications..."
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="salary">Salary</label>
                  <input
                    type="text"
                    id="salary"
                    name="salary"
                    value={formData.salary}
                    onChange={handleInputChange}
                    placeholder="e.g., $100,000 - $130,000"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="employment_type">Employment Type</label>
                  <select
                    id="employment_type"
                    name="employment_type"
                    value={formData.employment_type}
                    onChange={handleInputChange}
                  >
                    <option value="">Select type</option>
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Contract">Contract</option>
                    <option value="Remote">Remote</option>
                    <option value="Internship">Internship</option>
                  </select>
                </div>

                <div className="form-actions">
                  <button type="submit" className="btn btn-success">
                    {editingJob ? '💾 Update Job' : '➕ Create Job'}
                  </button>
                  <button type="button" className="btn btn-secondary" onClick={resetForm}>
                    ❌ Cancel
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Jobs List */}
        <div>
          <h2 style={{ marginBottom: '20px' }}>📋 All Job Postings ({jobs.length})</h2>

          {loading ? (
            <div className="loading">Loading jobs...</div>
          ) : jobs.length === 0 ? (
            <div className="empty-state">
              <h2>No job postings yet</h2>
              <p>Click "Add New Job Posting" to create your first job posting!</p>
            </div>
          ) : (
            <div className="jobs-grid">
              {jobs.map(job => (
                <div key={job.id} className="job-card">
                  <h3>{job.title}</h3>
                  <div className="company">{job.company}</div>
                  <div className="location">📍 {job.location}</div>
                  <div className="description">{job.description}</div>
                  
                  {job.requirements && (
                    <div style={{ marginBottom: '10px' }}>
                      <strong>Requirements:</strong>
                      <p style={{ color: '#666', fontSize: '0.9rem', marginTop: '5px' }}>
                        {job.requirements}
                      </p>
                    </div>
                  )}

                  <div className="meta">
                    {job.salary && <span>💰 {job.salary}</span>}
                    {job.employment_type && <span>📌 {job.employment_type}</span>}
                    <span>📅 {new Date(job.created_at).toLocaleDateString()}</span>
                  </div>

                  <div className="actions">
                    <button
                      className="btn btn-primary"
                      onClick={() => handleEdit(job)}
                    >
                      ✏️ Edit
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={() => handleDelete(job.id)}
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;

