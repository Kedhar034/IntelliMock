import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Login() {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if(!formData.username || !formData.password) {
      alert('Please enter username and password');
      return;
    }

    try {
      const response = await fetch('http://localhost:8000/api/login', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        credentials: 'include',
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if(response.ok) {
        // Redirect to chat page or main app with session info
        const params = new URLSearchParams({
          sessionId: data.sessionID,
          username: data.username,
          role: data.Role || 'user',
        }).toString();
        window.location.href = `/chat?${params}`;
      } else {
        alert(data.error || 'Login failed');
      }
    } catch(err) {
      console.error(err);
      alert('Server error');
    }
  };

  const handleGoogleLogin = () => {
    window.open('http://localhost:8000/api/auth/google', '_self');
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-black text-white">
      <form onSubmit={handleSubmit} className="max-w-md w-full space-y-6 bg-gray-900 p-8 rounded-lg">
        <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>

        <input
          type="text"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
          className="w-full p-3 rounded-md bg-gray-800 border border-gray-700"
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          className="w-full p-3 rounded-md bg-gray-800 border border-gray-700"
        />

        <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-md font-semibold">
          Login
        </button>

        <div className="text-center mt-6">
          <button
            type="button"
            onClick={handleGoogleLogin}
            className="w-full bg-red-600 hover:bg-red-700 py-3 rounded-md font-semibold"
          >
            Sign in with Google
          </button>
          <Link to="/register" className="text-center text-sm flex text-blue-400 hover:underline mt-4">New user? Register here</Link>
        </div>
      </form>
    </div>
  );
}
