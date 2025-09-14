import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Register() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if(!formData.username || !formData.email || !formData.password) {
      alert('Please fill all fields');
      return;
    }

    try {
      const response = await fetch('http://localhost:8000/api/register', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        credentials: 'include',
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if(response.ok) {
        alert('Registration successful! Please login.');
        window.location.href = '/login'; // Redirect to login
      } else {
        alert(data.error || 'Registration failed');
      }
    } catch (error) {
      console.error(error);
      alert('Server error');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-black text-white">
      <form onSubmit={handleSubmit} className="max-w-md w-full space-y-6 bg-gray-900 p-8 rounded-lg">
        <h2 className="text-2xl font-bold mb-4 text-center">Register</h2>

        <input
          type="text"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
          className="w-full p-3 rounded-md bg-gray-800 border border-gray-700"
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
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
          Register
        </button>
        <Link to="/login" className="text-center text-sm flex text-blue-400 hover:underline">Return to login</Link>
      </form>
    </div>
  );
}
