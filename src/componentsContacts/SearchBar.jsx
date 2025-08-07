// src/components/SearchBar.jsx
import React, { useState, useEffect } from 'react';

function SearchBar({ allContacts, setDisplayContacts }) {
  const [term, setTerm] = useState('');

  useEffect(() => {
    const filtered = allContacts.filter(c =>
      c.name.toLowerCase().includes(term.toLowerCase()) ||
      c.email.toLowerCase().includes(term.toLowerCase())
    );
    setDisplayContacts(filtered);
  }, [term, allContacts, setDisplayContacts]);

  return (
    <div className="my-2">
      <input
        type="text"
        className="form-control"
        placeholder="Buscar por nombre o email..."
        value={term}
        onChange={e => setTerm(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;