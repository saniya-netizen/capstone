import React, { useState, useContext } from 'react';
import api from '../../api/api';
import { AuthContext } from '../../contexts/AuthContext';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const onSubmit = async e => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/login', form);
      login(res.data.token, res.data.user);
      toast.success('Logged in');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="container py-4">
      <h3>Login</h3>
      <form onSubmit={onSubmit}>
        <input name="email" value={form.email} onChange={onChange} required placeholder="Email" className="form-control mb-2"/>
        <input name="password" value={form.password} onChange={onChange} type="password" required placeholder="Password" className="form-control mb-2"/>
        <button className="btn btn-primary">Login</button>
      </form>
    </div>
  );
}