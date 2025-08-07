// src/components/ContactList.jsx
import React from 'react';
import ContactCard from './ContactCard.jsx';

function ContactList({ contacts, onEdit, onDelete }) {
  if (!contacts.length) return <p className="text-center">No hay contactos.</p>;
  return (
    <div>
      {contacts.map(c => (
        <ContactCard
          key={c.id}
          contact={c}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default ContactList;