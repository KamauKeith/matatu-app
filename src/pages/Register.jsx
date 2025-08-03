import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'rider'
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        const response = await fetch('http://localhost:5000/api/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(form),
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.error || 'Registration Failed.');
        } else {
            alert('Registration Successful!');
            navigate('/');
        }
    } catch (err) {
        console.error('Error registering:', err);
        alert('An error occured.Try again.');
    }
  };

  return (
    <div className="register-page">
      <h2>Create an Account</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
        /><br />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        /><br />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
        /><br />

        <select name="role" value={form.role} onChange={handleChange}>
          <option value="rider">Rider</option>
          <option value="driver">Driver</option>
        </select><br />

        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default Register;
