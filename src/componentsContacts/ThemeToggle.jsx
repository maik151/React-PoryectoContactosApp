// src/components/ThemeToggle.jsx
import React, { useEffect, useState } from 'react';

function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('bg-dark', dark);
    document.body.classList.toggle('text-light', dark);
    document.body.classList.toggle('dark', dark);
  }, [dark]);

  return (
    <button
      className="btn btn-outline-secondary"
      onClick={() => setDark(prev => !prev)}
    >
      {dark ? 'Modo Claro' : 'Modo Oscuro'}
    </button>
  );
}

export default ThemeToggle;