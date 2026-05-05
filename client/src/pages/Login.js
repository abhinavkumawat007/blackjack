import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMutation } from '@apollo/client';

import { LOGIN } from '../utils/mutations';
import Auth from '../utils/auth';
import './Auth.css';

const Login = () => {
  const [formState, setFormState] = useState({ email: '', password: '' });
  const [login, { error, loading }] = useMutation(LOGIN);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const { data } = await login({ variables: { ...formState } });
    Auth.login(data.login.token);
  };

  return (
    <section id="authSection">
      <div id="authContent">
        <h1>
          Log<span>In</span>
        </h1>
        <form onSubmit={handleSubmit} className="authForm">
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={formState.email}
            onChange={handleChange}
            autoComplete="email"
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={formState.password}
            onChange={handleChange}
            autoComplete="current-password"
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? 'Logging in…' : 'Log in'}
          </button>
        </form>

        {error ? <p className="authError">Login failed. Check credentials.</p> : null}

        <p className="authAlt">
          New here? <Link to="/signup">Create an account</Link>
        </p>
      </div>
    </section>
  );
};

export default Login;
