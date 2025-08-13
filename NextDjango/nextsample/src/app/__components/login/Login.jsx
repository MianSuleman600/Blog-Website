"use client";

import './login.css';
import { useState } from 'react';
import Link from 'next/link';
import { redirect } from 'next/dist/server/api-utils';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    try {
      const response = await fetch('http://127.0.0.1:8000/api/users/login/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });
  
      if (!response.ok) {
        // Handle non-200 status codes
        const errorText = await response.text();
        console.error('Error response:', errorText);
        return;
      }
  
      const data = await response.json();
      
      console.log('Login successful!', data.token);
  
      // Save the token in local storage or a cookie
      localStorage.setItem('accessToken', data.token.access);
      localStorage.setItem('refreshToken', data.token.refresh);
  
      // Redirect to another page or perform other actions
      window.location.href = '/productlist'; // Adjust the redirect URL as needed
    } catch (error) {
      console.error('Fetch error:', error);
    }
  };
  

  return (
    <div className='mainWrapper'>
      <h1>Login</h1>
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
        <label>Password</label>
        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          onChange={(e) => setPassword(e.target.value)}
          value={password}
          required
        />
        <button type="submit">Login</button>
        {error && <p className='error'>{error}</p>}
      </form>
      <p>Don't have an account? <Link href="/signup"><span>Sign Up</span></Link></p>
    </div>
  );
}

export default Login;
