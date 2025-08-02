'use client';

import { useState, useEffect } from 'react';

export default function UserProfilePage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    organization: '',
  });

  const [message, setMessage] = useState('');
  useEffect(() => {
    const savedProfile = JSON.parse(localStorage.getItem('userProfile'));
    if (savedProfile) {
      setForm(savedProfile);
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    localStorage.setItem('userProfile', JSON.stringify(form));
    setMessage('Profile updated successfully!');
    setTimeout(() => setMessage(''), 2000);
  };

  const handleReset = () => {
    setForm({ name: '', email: '', organization: '' });
    localStorage.removeItem('userProfile');
    setMessage('Profile reset.');
    setTimeout(() => setMessage(''), 2000);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>User Profile</h2>

      <form onSubmit={handleUpdate} style={styles.form}>
        <label style={styles.label}>Name:</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          style={styles.input}
        />

        <label style={styles.label}>Email:</label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          style={styles.input}
        />

        <label style={styles.label}>Organization:</label>
        <input
          type="text"
          name="organization"
          value={form.organization}
          onChange={handleChange}
          style={styles.input}
        />

        <div style={{ marginTop: '20px' }}>
          <button type="submit" style={styles.button}>Update</button>
          <button type="button" style={styles.secondaryButton} onClick={handleReset}>Reset</button>
        </div>

        {message && <p style={styles.message}>{message}</p>}
      </form>
    </div>
  );
}

const styles = {
  container: {
    background: '#1e1e2f',
    color: 'white',
    padding: '30px',
    borderRadius: '12px',
    marginTop: '20px',
    fontFamily: 'Segoe UI, sans-serif',
    boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
  },
  heading: {
    fontSize: '24px',
    marginBottom: '20px',
    color: '#ff4d4d',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
  },
  label: {
    margin: '10px 0 5px 0',
  },
  input: {
    padding: '10px',
    borderRadius: '8px',
    border: '1px solid #ccc',
    fontSize: '14px',
  },
  button: {
    marginRight: '10px',
    padding: '10px 18px',
    background: 'linear-gradient(135deg, #8B0000, #DC143C)',
    color: 'white',
    fontWeight: 'bold',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
  },
  secondaryButton: {
    padding: '10px 18px',
    background: 'white',
    color: '#8B0000',
    fontWeight: 'bold',
    border: '2px solid #DC143C',
    borderRadius: '8px',
    cursor: 'pointer',
  },
  message: {
    marginTop: '20px',
    fontWeight: 'bold',
    color: '#00FF7F',
  },
};
