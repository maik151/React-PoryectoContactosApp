// src/components/FilterSort.jsx
import React, { useState, useEffect } from 'react';

function FilterSort({ allContacts, setDisplayContacts }) {
  const [sortOrder, setSortOrder] = useState('AZ');
  const [filterLetter, setFilterLetter] = useState('');

  useEffect(() => {
    let filtered = [...allContacts];
    if (filterLetter) {
      filtered = filtered.filter(c => c.name.toUpperCase().startsWith(filterLetter));
    }
    filtered.sort((a, b) => {
      if (a.name < b.name) return sortOrder === 'AZ' ? -1 : 1;
      if (a.name > b.name) return sortOrder === 'AZ' ? 1 : -1;
      return 0;
    });
    setDisplayContacts(filtered);
  }, [allContacts, sortOrder, filterLetter, setDisplayContacts]);

  const letters = Array.from(
    new Set(allContacts.map(c => c.name[0].toUpperCase()))
  ).sort();

  return (
    <div className="d-flex align-items-center my-2">
      <div className="me-3">
        <label className="form-label me-1">Orden:</label>
        <select
          className="form-select d-inline-block w-auto"
          value={sortOrder}
          onChange={e => setSortOrder(e.target.value)}
        >
          <option value="AZ">A - Z</option>
          <option value="ZA">Z - A</option>
        </select>
      </div>
      <div>
        <label className="form-label me-1">Filtrar letra:</label>
        <select
          className="form-select d-inline-block w-auto"
          value={filterLetter}
          onChange={e => setFilterLetter(e.target.value)}
        >
          <option value="">Todas</option>
          {letters.map(l => (
            <option key={l} value={l}>{l}</option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default FilterSort;