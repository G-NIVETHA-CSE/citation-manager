'use client';

import React from 'react';

export default function DashboardPage() {
  const handleViewGardeners = () => {
    alert('Navigating to Rooftop Gardeners List...');
  };

  const handleViewReports = () => {
    alert('Opening Investment Reports...');
  };

  const handleOpenMonitor = () => {
    alert('Accessing Crop Price Monitor...');
  };

  const handleSendNotification = () => {
    alert('Launching Notification Center...');
  };

  const handleViewAnalytics = () => {
    alert('Opening Analytics Dashboard...');
  };

  return (
    <div style={pageStyle}>
      <h2 style={headingStyle}>🌿 Admin Dashboard</h2>

      <div style={gridStyle}>
        <div style={cardStyle}>
          <h3 style={cardTitle}>🌱 Gardeners Overview</h3>
          <p style={cardText}>Easily access and manage profiles of rooftop gardeners contributing to green urban living.</p>
          <button style={buttonStyle} onClick={handleViewGardeners}>View Gardeners</button>
        </div>

        <div style={cardStyle}>
          <h3 style={cardTitle}>📈 Investor Reports</h3>
          <p style={cardText}>Track investments, profits, and discover patterns that enhance financial planning.</p>
          <button style={buttonStyle} onClick={handleViewReports}>View Reports</button>
        </div>

        <div style={cardStyle}>
          <h3 style={cardTitle}>🛒 Crop Price Center</h3>
          <p style={cardText}>Update and review pricing of rooftop crops in real-time to ensure fair trade.</p>
          <button style={buttonStyle} onClick={handleOpenMonitor}>Open Monitor</button>
        </div>

        <div style={cardStyle}>
          <h3 style={cardTitle}>📢 Broadcast Alerts</h3>
          <p style={cardText}>Send instant notifications and announcements to users and stakeholders.</p>
          <button style={buttonStyle} onClick={handleSendNotification}>Notify Now</button>
        </div>

        <div style={cardStyle}>
          <h3 style={cardTitle}>📊 Growth Analytics</h3>
          <p style={cardText}>Analyze user signups, gardener activities, and platform engagement metrics.</p>
          <button style={buttonStyle} onClick={handleViewAnalytics}>View Analytics</button>
        </div>
      </div>
    </div>
  );
}
const pageStyle = {
  padding: '2rem',
  fontFamily: 'Arial, sans-serif',
  backgroundColor: '#fff0f0',
  minHeight: '100vh',
};

const headingStyle = {
  fontSize: '30px',
  color: '#8B0000',
  marginBottom: '1rem',
};

const infoStyle = {
  background: '#fefefe',
  padding: '1rem',
  borderRadius: '8px',
  lineHeight: '1.6',
  marginBottom: '2rem',
  border: '1px solid #ddd',
};

const gridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
  gap: '1.5rem',
};

const cardStyle = {
  backgroundColor: '#ffffff',
  border: '1px solid #ddd',
  padding: '1.5rem',
  borderRadius: '12px',
  boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
  textAlign: 'center',
  transition: 'transform 0.2s ease',
};

const cardTitle = {
  fontSize: '22px',
  color: '#8B0000',
  marginBottom: '0.75rem',
};

const cardText = {
  fontSize: '15px',
  color: '#333',
  marginBottom: '1.25rem',
};

const buttonStyle = {
  backgroundColor: '#8B0000',
  color: '#fff',
  border: 'none',
  padding: '10px 24px',
  borderRadius: '8px',
  cursor: 'pointer',
  fontWeight: 'bold',
  fontSize: '14px',
};
