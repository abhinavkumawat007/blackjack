import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMutation } from '@apollo/client';

import { ADD_USER } from '../utils/mutations';
import Auth from '../utils/auth';
import './Auth.css';

const Signup = () => {
  const [formState, setFormState] = useState({
    username: '',
    email: '',
    password: '',
  });
  const [addUser, { error, loading }] = useMutation(ADD_USER);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const { data } = await addUser({ variables: { ...formState } });
    Auth.login(data.addUser.token);
  };

  return (
    <section id="authSection">
      <div id="authContent">
        <h1>
          Sign<span>Up</span>
        </h1>
        <form onSubmit={handleSubmit} className="authForm">
          <input
            name="username"
            placeholder="Username"
            value={formState.username}
            onChange={handleChange}
            autoComplete="username"
            minLength={3}
            required
          />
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
            placeholder="Password (min 8 chars)"
            value={formState.password}
            onChange={handleChange}
            autoComplete="new-password"
            minLength={8}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? 'Creating…' : 'Sign up'}
          </button>
        </form>

        {error ? <p className="authError">Signup failed. Try a different email/username.</p> : null}

        <p className="authAlt">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </div>
    </section>
  );
};

export default Signup;
