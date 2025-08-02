'use client';

import { useEffect, useState } from 'react';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [citations, setCitations] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem('citations');
    if (stored) {
      const parsed = JSON.parse(stored);
      setCitations(parsed);
      setResults(parsed);
    }
  }, []);

  const handleSaveCitation = (citation) => {
    const existing = JSON.parse(localStorage.getItem('myCitations')) || [];
    const alreadySaved = existing.find((c) => c.id === citation.id);
    if (!alreadySaved) {
      const updated = [...existing, citation];
      localStorage.setItem('myCitations', JSON.stringify(updated));
      alert('Citation saved!');
    } else {
      alert('Already saved!');
    }
  };

  const handleSubscribe = async (citation) => {
  const name = prompt("Enter your name:");
  const email = prompt("Enter your email:");

  if (!name || !email) {
    alert("Name and Email are required to subscribe.");
    return;
  }

  const subscription = {
    citationId: citation.id,
    title: citation.title,
    name,
    email,
    status: 'Active',
  };

  try {
    const res = await fetch('/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(subscription),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message || "Subscription failed");
    } else {
      alert("Subscribed successfully!");
    }
  } catch (err) {
    alert("Server error. Try again.");
    console.error(err);
  }
};


  const handleSearch = () => {
    if (query.trim() === '') {
      setResults(citations);
      return;
    }

    const filtered = citations.filter((c) =>
      c.title.toLowerCase().includes(query.toLowerCase()) ||
      c.source.toLowerCase().includes(query.toLowerCase())
    );
    setResults(filtered);
  };

  return (
    <div style={styles.container}>
      <h2>🔍 Search Citations</h2>
      <input
        type="text"
        placeholder="Enter title or source"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={styles.input}
      />
      <button onClick={handleSearch} style={styles.button}>Search</button>

      {results.length > 0 ? (
        results.map((r) => (
          <div key={r.id} style={styles.card}>
            <p><strong>{r.title}</strong></p>
            <p>Source: {r.source}</p>
            <p>Year: {r.year}</p>
            <button
              onClick={() => handleSaveCitation(r)}
              style={styles.saveButton}
            >
              Save
            </button>
            <button
              onClick={() => handleSubscribe(r)}
              style={{ ...styles.saveButton, background: '#2196f3', marginLeft: '10px' }}
            >
              Subscribe
            </button>
          </div>
        ))
      ) : (
        <p style={{ marginTop: '10px' }}>No citations found.</p>
      )}
    </div>
  );
}

const styles = {
  container: { padding: '20px', background: '#121212', color: '#fff' },
  input: {
    padding: '10px',
    width: '60%',
    marginRight: '10px',
    borderRadius: '6px',
    border: '1px solid #444',
    background: '#222',
    color: '#fff',
  },
  button: {
    padding: '10px 20px',
    background: '#ff4d4d',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  saveButton: {
    marginTop: '10px',
    background: '#4caf50',
    color: '#fff',
    border: 'none',
    padding: '6px 12px',
    borderRadius: '5px',
    cursor: 'pointer',
  },
  card: {
    background: '#222',
    padding: '15px',
    marginTop: '10px',
    borderRadius: '8px',
    boxShadow: '0 0 6px rgba(255, 255, 255, 0.1)',
  },
};
