import React, { useState, useEffect, useContext } from 'react';
import api from '../api/api';
import { AuthContext } from '../contexts/AuthContext';
import { toast } from 'react-toastify';

export default function Profile() {
  const { user, login } = useContext(AuthContext);
  const [form, setForm] = useState({ 
    name: '', 
    email: '', 
    password: '',
    confirmPassword: '' 
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setForm({ 
        name: user.name || '', 
        email: user.email || '',
        password: '',
        confirmPassword: ''
      });
    }
  }, [user]);

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    
    if (form.password && form.password !== form.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    setLoading(true);
    try {
      const payload = { name: form.name, email: form.email };
      if (form.password) payload.password = form.password;

      const res = await api.put('/users/profile', payload);
      
      // Update local user data
      const token = localStorage.getItem('token');
      login(token, res.data.user);
      
      toast.success(res.data.message || 'Profile updated successfully');
      setForm({ ...form, password: '', confirmPassword: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4">
      <h3>Update Profile</h3>
      <div className="row">
        <div className="col-md-6">
          <form onSubmit={onSubmit}>
            <div className="mb-3">
              <label className="form-label">Name</label>
              <input 
                name="name" 
                value={form.name} 
                onChange={onChange} 
                required 
                className="form-control"
              />
            </div>
            
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input 
                name="email" 
                type="email"
                value={form.email} 
                onChange={onChange} 
                required 
                className="form-control"
              />
            </div>
            
            <div className="mb-3">
              <label className="form-label">New Password (leave blank to keep current)</label>
              <input 
                name="password" 
                type="password"
                value={form.password} 
                onChange={onChange} 
                className="form-control"
                placeholder="Enter new password"
              />
            </div>
            
            <div className="mb-3">
              <label className="form-label">Confirm New Password</label>
              <input 
                name="confirmPassword" 
                type="password"
                value={form.confirmPassword} 
                onChange={onChange} 
                className="form-control"
                placeholder="Confirm new password"
              />
            </div>
            
            <button className="btn btn-primary" disabled={loading}>
              {loading ? 'Updating...' : 'Update Profile'}
            </button>
          </form>
        </div>
        
        <div className="col-md-6">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Current User Info</h5>
              <p><strong>Role:</strong> {user?.role}</p>
              <p><strong>Account ID:</strong> {user?.id}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}