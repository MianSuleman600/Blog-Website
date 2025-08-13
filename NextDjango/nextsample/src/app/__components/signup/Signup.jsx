"use client";

import './signup.css';
import { useState } from 'react';
import Link from 'next/link';

function Signup() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Ensure passwords match before sending request
    if (password !== confirmPassword) {
      console.error('Passwords do not match!');
      return;
    }

    const response = await fetch('http://127.0.0.1:8000/api/users/register/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, email, password, password2: confirmPassword }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error(data.message || 'Something went wrong!');
    } else {
      console.log('Signup successful!');
      console.log('Token:', data.token);

      // Save the token in local storage or a cookie
      localStorage.setItem('accessToken', data.token.access);
      localStorage.setItem('refreshToken', data.token.refresh);

      // Redirect to another page or perform other actions
      window.location.href = '/login';
    }
  };

  return (
    <div className='mainWrapper'>
      <h1>Create a new Account</h1>
      <form onSubmit={handleSubmit}>
        <label>Username</label>
        <input
          type="text"
          name="username"
          placeholder="Enter Username"
          onChange={(e) => setUsername(e.target.value)}
          value={username}
          required
        />
        <label>Email</label>
        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          onChange={(e) => setEmail(e.target.value)}
          value={email}
          required
        />
        <label>Password</label>
        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          onChange={(e) => setPassword(e.target.value)}
          value={password}
          required
        />
        <label>Confirm Password</label>
        <input
          type="password"
          name="password2"  // Changed to match the expected field name
          placeholder="Confirm Password"
          onChange={(e) => setConfirmPassword(e.target.value)}
          value={confirmPassword}
          required
        />
        <button type="submit">Signup</button>
      </form>
      <p>Already have an account? <Link href="/login"><span>Login</span></Link></p>
    </div>
  );
}

export default Signup;
