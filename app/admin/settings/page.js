'use client';
import React, { useState } from 'react';

export default function SettingsPage() {
  const [theme, setTheme] = useState('light');
  const [password, setPassword] = useState('');
  const [adminName, setAdminName] = useState('');
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPhone, setAdminPhone] = useState('');
  const [adminDesignation, setAdminDesignation] = useState('');
  const [adminAddress, setAdminAddress] = useState('');
  const [profilePicUrl, setProfilePicUrl] = useState('');

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const pageStyle = {
    minHeight: '100vh',
    padding: '2rem',
    fontFamily: 'Arial, sans-serif',
    background: theme === 'light' ? '#fff' : '#121212',
    color: theme === 'light' ? '#000' : '#fff',
    transition: 'all 0.3s ease',
  };

  const headerStyle = {
    fontSize: '2rem',
    color: '#8B0000',
    borderBottom: '2px solid #DC143C',
    paddingBottom: '0.5rem',
    marginBottom: '2rem',
  };

  const sectionStyle = {
    marginBottom: '2rem',
    backgroundColor: theme === 'light' ? '#f2f2f2' : '#1e1e1e',
    padding: '1.5rem',
    borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
  };

  const inputStyle = {
    width: '100%',
    padding: '0.75rem',
    marginBottom: '1rem',
    borderRadius: '8px',
    border: '1px solid #ccc',
    fontSize: '1rem',
    background: theme === 'light' ? '#fff' : '#2c2c2c',
    color: theme === 'light' ? '#000' : '#fff',
  };

  const buttonStyle = {
    padding: '0.75rem 1.5rem',
    background: 'linear-gradient(to right, #8B0000, #000000)',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    fontSize: '1rem',
    cursor: 'pointer',
  };

  return (
    <div style={pageStyle}>
      <h1 style={headerStyle}>Admin Settings</h1>
      <div style={sectionStyle}>
        <h3 style={{ marginBottom: '1rem' }}>🔐 Change Password</h3>
        <input
          type="password"
          placeholder="Enter new password"
          style={inputStyle}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button style={buttonStyle} onClick={() => alert('Password changed successfully!')}>
          Update Password
        </button>
      </div>
      <div style={sectionStyle}>
        <h3 style={{ marginBottom: '1rem' }}>🌓 Toggle Theme</h3>
        <button style={buttonStyle} onClick={toggleTheme}>
          Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
        </button>
      </div>
      <div style={sectionStyle}>
        <h3 style={{ marginBottom: '1rem' }}>👤 Admin Profile</h3>

        <input
          type="text"
          placeholder="Enter your name"
          style={inputStyle}
          value={adminName}
          onChange={(e) => setAdminName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Enter your email"
          style={inputStyle}
          value={adminEmail}
          onChange={(e) => setAdminEmail(e.target.value)}
        />
        <input
          type="text"
          placeholder="Enter your phone number"
          style={inputStyle}
          value={adminPhone}
          onChange={(e) => setAdminPhone(e.target.value)}
        />
        <input
          type="text"
          placeholder="Enter your designation"
          style={inputStyle}
          value={adminDesignation}
          onChange={(e) => setAdminDesignation(e.target.value)}
        />
        <input
          type="text"
          placeholder="Enter your address"
          style={inputStyle}
          value={adminAddress}
          onChange={(e) => setAdminAddress(e.target.value)}
        />
        <input
          type="text"
          placeholder="Profile picture URL"
          style={inputStyle}
          value={profilePicUrl}
          onChange={(e) => setProfilePicUrl(e.target.value)}
        />

        {profilePicUrl && (
          <div style={{ marginBottom: '1rem' }}>
            <img
              src={profilePicUrl}
              alt="Admin"
              style={{ width: '100px', height: '100px', borderRadius: '50%' }}
            />
          </div>
        )}

        <button style={buttonStyle} onClick={() => alert('Profile updated!')}>
          Save Profile
        </button>
      </div>
    </div>
  );
}
