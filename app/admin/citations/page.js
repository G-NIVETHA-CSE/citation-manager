'use client';
import { useEffect, useState } from 'react';

export default function CitationsPage() {
  const [citations, setCitations] = useState([]);
  const [newCitation, setNewCitation] = useState({ title: '', source: '', year: '' });
  const [editId, setEditId] = useState(null);

  const fetchCitations = async () => {
    const res = await fetch('/api/citations');
    const data = await res.json();
    setCitations(data);
  };

  useEffect(() => {
    fetchCitations();
  }, []);

  const handleAddOrUpdate = async () => {
    const { title, source, year } = newCitation;
    if (!title || !source || !year) return;

    if (editId) {
      await fetch(`/api/citations/${editId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, source, year }),
      });
      setEditId(null);
    } else {
      await fetch('/api/citations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, source, year }),
      });
    }

    setNewCitation({ title: '', source: '', year: '' });
    fetchCitations();
  };

  const handleDelete = async (id) => {
    await fetch(`/api/citations/${id}`, { method: 'DELETE' });
    fetchCitations();
    if (editId === id) {
      setEditId(null);
      setNewCitation({ title: '', source: '', year: '' });
    }
  };

  const handleEdit = (citation) => {
    setNewCitation({ title: citation.title, source: citation.source, year: citation.year });
    setEditId(citation._id);
  };

  const handleChange = (e) => {
    setNewCitation({ ...newCitation, [e.target.name]: e.target.value });
  };

  const styles = {
  navbar: {
    background: 'linear-gradient(to right, #8B0000, #000000)',
    padding: '1.5rem 2rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    color: '#ffffff',
    fontWeight: '600',
    fontSize: '20px',
    fontFamily: 'Segoe UI, sans-serif',
    boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
  },
  container: {
    padding: '3rem 1rem',
    backgroundColor: '#ffffff',
    minHeight: '100vh',
    fontFamily: 'Segoe UI, sans-serif',
  },
  formContainer: {
    background: '#f9f9f9',
    padding: '2rem',
    borderRadius: '12px',
    boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
    maxWidth: '700px',
    margin: '2rem auto',
  },
  input: {
    padding: '0.75rem',
    margin: '0.6rem 0',
    width: '100%',
    border: '1px solid #ccc',
    borderRadius: '8px',
    fontSize: '16px',
    outline: 'none',
  },
  button: {
    padding: '0.7rem 1.4rem',
    backgroundImage: 'linear-gradient(to right, #8B0000, #000000)',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600',
    marginTop: '1rem',
    marginRight: '1rem',
    transition: 'transform 0.2s, box-shadow 0.2s',
  },
  card: {
    background: '#fdfdfd',
    borderRadius: '10px',
    boxShadow: '0 6px 16px rgba(0,0,0,0.07)',
    padding: '1.5rem',
    marginBottom: '1.5rem',
    transition: 'transform 0.2s',
  },
  heading: {
    color: '#8B0000',
    textAlign: 'center',
    marginBottom: '1.5rem',
    fontSize: '24px',
  },
};


  return (
    <div>
      <div style={styles.navbar}>
        <div>Admin Dashboard</div>
        <div>Citations</div>
      </div>
      <div style={styles.container}>
        <h2 style={styles.heading}>Citation Management</h2>
        <div style={styles.formContainer}>
          <h3>{editId ? 'Edit Citation' : 'Add New Citation'}</h3>
          <input
            type="text"
            placeholder="Title"
            name="title"
            value={newCitation.title}
            onChange={handleChange}
            style={styles.input}
          />
          <input
            type="text"
            placeholder="Source"
            name="source"
            value={newCitation.source}
            onChange={handleChange}
            style={styles.input}
          />
          <input
            type="number"
            placeholder="Year"
            name="year"
            value={newCitation.year}
            onChange={handleChange}
            style={styles.input}
          />
          <button onClick={handleAddOrUpdate} style={styles.button}>
            {editId ? 'Update Citation' : 'Add Citation'}
          </button>
          {editId && (
            <button
              onClick={() => {
                setEditId(null);
                setNewCitation({ title: '', source: '', year: '' });
              }}
              style={{ ...styles.button, backgroundColor: '#555' }}
            >
              Cancel Edit
            </button>
          )}
        </div>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <h3 style={{ marginBottom: '1rem' }}>Existing Citations</h3>
          {citations.length === 0 ? (
            <p style={{ textAlign: 'center' }}>No citations available.</p>
          ) : (
            citations.map((citation) => (
              <div key={citation._id} style={styles.card}>
                <p><strong>Title:</strong> {citation.title}</p>
                <p><strong>Source:</strong> {citation.source}</p>
                <p><strong>Year:</strong> {citation.year}</p>
                <div style={{ marginTop: '0.5rem' }}>
                  <button onClick={() => handleEdit(citation)} style={styles.button}>
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(citation._id)}
                    style={{ ...styles.button, backgroundColor: '#888' }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
