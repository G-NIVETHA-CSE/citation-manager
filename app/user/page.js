'use client';

import { useEffect, useState } from 'react';

export default function MyCitationsPage() {
  const [savedCitations, setSavedCitations] = useState([]);
  const [notes, setNotes] = useState({});

  useEffect(() => {
    const stored = localStorage.getItem('myCitations'); 
    if (stored) {
      setSavedCitations(JSON.parse(stored));
    }
  }, []);

  const handleLike = (id) => {
    alert('You liked the citation with ID: ' + id);
  };

  const handleNoteChange = (id, value) => {
    setNotes((prev) => ({ ...prev, [id]: value }));
  };

  const handleExport = (citation) => {
    const text = `${citation.title} - ${citation.source} (${citation.year})`;
    navigator.clipboard.writeText(text);
    alert('Citation copied to clipboard!');
  };

  const handleShare = (citation) => {
    const text = `Check out this citation:\n${citation.title}\nSource: ${citation.source}\nYear: ${citation.year}`;
    navigator.clipboard.writeText(text);
    alert('Shareable text copied to clipboard!');
  };

  return (
    <div style={styles.container}>
      <h2 style={{ color: '#ff4d4d' }}>📚 My Citations</h2>

      {savedCitations.length === 0 ? (
        <p style={{ color: '#ccc' }}>
          You haven’t saved any citations yet. Go to the Search page to find and save citations.
        </p>
      ) : (
        savedCitations.map((c) => (
          <div key={c.id} style={styles.card}>
            <p><strong>{c.title}</strong></p>
            <p>Source: {c.source}</p>
            <p>Year: {c.year}</p>

            <textarea
              placeholder="Add personal note..."
              value={notes[c.id] || ''}
              onChange={(e) => handleNoteChange(c.id, e.target.value)}
              style={styles.textarea}
            />

            <div style={styles.actions}>
              <button onClick={() => handleLike(c.id)}>❤️ Like</button>
              <button onClick={() => handleExport(c)}>📋 Export</button>
              <button onClick={() => handleShare(c)}>🔗 Share</button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: '20px',
    fontFamily: 'Arial',
    background: '#121212',
    color: '#fff',
    minHeight: '100vh',
  },
  card: {
    background: '#222',
    padding: '15px',
    marginBottom: '15px',
    borderRadius: '8px',
    boxShadow: '0 0 6px rgba(255, 255, 255, 0.1)',
  },
  textarea: {
    width: '100%',
    marginTop: '10px',
    padding: '8px',
    background: '#1e1e1e',
    color: '#fff',
    border: '1px solid #444',
    borderRadius: '6px',
    resize: 'vertical',
  },
  actions: {
    marginTop: '10px',
    display: 'flex',
    gap: '10px',
  },
};
