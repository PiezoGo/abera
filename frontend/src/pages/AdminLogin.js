import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { login } from '../services/api';
import '../styles/admin-login.css';

const TOKEN_KEY = 'abera_token';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    login(username, password)
      .then((r) => {
        const access = r.data?.access;
        if (access) {
          localStorage.setItem(TOKEN_KEY, access);
          navigate('/admin/dashboard');
        } else {
          setError('Invalid response from server.');
        }
      })
      .catch((err) => {
        setError(err.response?.data?.detail || err.response?.data?.message || 'Login failed. Please try again.');
      })
      .finally(() => setLoading(false));
  };

  return (
    <>
      <Helmet>
        <title>Abera - Admin Login</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <div className="admin-login-page">
        <motion.div
          className="admin-login-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="admin-login-title">Abera Admin</h1>
          <form onSubmit={handleSubmit} className="admin-login-form">
            <label htmlFor="admin-username" className="admin-login-label">Username</label>
            <input
              id="admin-username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="admin-login-input"
              required
              autoComplete="username"
              aria-label="Username"
            />
            <label htmlFor="admin-password" className="admin-login-label">Password</label>
            <input
              id="admin-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="admin-login-input"
              required
              autoComplete="current-password"
              aria-label="Password"
            />
            {error && <p className="admin-login-error" role="alert">{error}</p>}
            <button type="submit" className="admin-login-btn btn-purple" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>
          <p className="admin-login-back">
            <Link to="/">Back to store</Link>
          </p>
        </motion.div>
      </div>
    </>
  );
}
