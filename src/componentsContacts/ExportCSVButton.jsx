// src/components/ExportCSVButton.jsx
import React from 'react';

function ExportCSVButton({ contacts, filename = 'contacts.csv' }) {
  const handleExport = () => {
    if (!contacts.length) {
      alert('No hay contactos para exportar.');
      return;
    }
    // Cabeceras CSV
    const header = ['Nombre', 'Email', 'Teléfono', 'Dirección'];
    // Construye cada fila escapando comillas dobles
    const csvRows = [
      header.join(','),
      ...contacts.map(({ name, email, phone, address }) =>
        [name, email, phone, address]
          .map(value => `"${String(value).replace(/"/g, '""')}"`)
          .join(',')
      )
    ];
    const csvString = csvRows.join('\r\n');
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <button
      type="button"
      className="btn btn-outline-primary me-2"
      onClick={handleExport}
    >
      Exportar CSV
    </button>
  );
}

export default ExportCSVButton;
