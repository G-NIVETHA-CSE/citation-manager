'use client';
import React, { useState, useEffect } from 'react';

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [editUserId, setEditUserId] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', email: '' });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    const res = await fetch('/api/users');
    const data = await res.json();
    setUsers(data);
  };

  const handleEdit = (user) => {
    setEditUserId(user._id);
    setEditForm({ name: user.name, email: user.email });
  };

  const handleSave = async (id) => {
    await fetch(`/api/users/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(editForm),
    });
    setEditUserId(null);
    fetchUsers();
  };

  const toggleStatus = async (id, currentStatus) => {
    const newStatus = currentStatus === 'Active' ? 'Blocked' : 'Active';
    await fetch(`/api/users/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus }),
    });
    fetchUsers();
  };

  const handleDelete = async (id) => {
    await fetch(`/api/users/${id}`, { method: 'DELETE' });
    fetchUsers();
  };

  return (
    <div style={{
      padding: '2rem',
      fontFamily: 'Arial, sans-serif',
      backgroundColor: '#fff',
      minHeight: '100vh'
    }}>
      <h2 style={{ color: '#8B0000', fontSize: '2rem', marginBottom: '1.5rem' }}>Subscribed Users Management</h2>

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead style={{ backgroundColor: '#8B0000', color: '#fff' }}>
          <tr>
            <th style={{ padding: '0.75rem', textAlign: 'left' }}>Name</th>
            <th style={{ padding: '0.75rem', textAlign: 'left' }}>Email</th>
            <th style={{ padding: '0.75rem', textAlign: 'left' }}>Citation</th>
            <th style={{ padding: '0.75rem', textAlign: 'left' }}>Status</th>
            <th style={{ padding: '0.75rem', textAlign: 'left' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user._id} style={{ borderBottom: '1px solid #ccc' }}>
              <td style={{ padding: '0.75rem' }}>
                {editUserId === user._id ? (
                  <input
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  />
                ) : (
                  user.name
                )}
              </td>
              <td style={{ padding: '0.75rem' }}>
                {editUserId === user._id ? (
                  <input
                    value={editForm.email}
                    onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                  />
                ) : (
                  user.email
                )}
              </td>
              <td style={{ padding: '0.75rem' }}>{user.title}</td>
              <td style={{ padding: '0.75rem' }}>{user.status}</td>
              <td style={{ padding: '0.75rem' }}>
                {editUserId === user._id ? (
                  <button onClick={() => handleSave(user._id)} style={buttonStyle}>Save</button>
                ) : (
                  <>
                    <button onClick={() => handleEdit(user)} style={buttonStyle}>Edit</button>
                    <button onClick={() => toggleStatus(user._id, user.status)} style={buttonStyle}>
                      {user.status === 'Active' ? 'Block' : 'Unblock'}
                    </button>
                    <button onClick={() => handleDelete(user._id)} style={{ ...buttonStyle, backgroundColor: '#555' }}>
                      Delete
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const buttonStyle = {
  padding: '0.4rem 0.8rem',
  marginRight: '0.5rem',
  border: 'none',
  borderRadius: '4px',
  backgroundColor: '#8B0000',
  color: '#fff',
  cursor: 'pointer',
};
