import React from 'react';
import Offcanvas from 'react-bootstrap/Offcanvas';

export default function SideDrawer({ show, onHide, contact }) {
  if (!contact) return null;
  const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(contact.address)}`;
  return (
    <Offcanvas show={show} onHide={onHide} placement="end">
      <Offcanvas.Header closeButton>
        <Offcanvas.Title>Detalles</Offcanvas.Title>
      </Offcanvas.Header>
      <Offcanvas.Body>
        <h5>{contact.name}</h5>
        <p><strong>Email:</strong> {contact.email}</p>
        <p><strong>Tel:</strong> {contact.phone}</p>
        <p><strong>Dir:</strong> {contact.address}</p>
        <iframe
          src={mapUrl}
          width="100%"
          height="200"
          style={{ border:0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </Offcanvas.Body>
    </Offcanvas>
  );
}