import React from 'react';
import Tooltip from 'react-bootstrap/Tooltip';
import OverlayTrigger from 'react-bootstrap/OverlayTrigger';

function ContactCard({ contact, onEdit, onDelete }) {
  const initials = contact.name?.split(' ').map(n=>n[0]).join('').toUpperCase();
  return (
    <div className="card mb-3 animate__animated animate__fadeIn">
      <div className="card-body d-flex align-items-start">
        <div className="me-3">
          {contact.photo
            ? <img src={contact.photo} alt={contact.name} className="rounded-circle" style={{ width:60, height:60, objectFit:'cover' }} />
            : <div className="rounded-circle bg-secondary text-white d-flex align-items-center justify-content-center" style={{ width:60, height:60, fontWeight:'500' }}>{initials}</div>
          }
        </div>
        <div className="flex-grow-1 animate__animated animate__fadeInUp animate__delay-2s">
          <h5 className="card-title">{contact.name}</h5>
          <p className="card-text mb-1"><strong>Email:</strong> {contact.email}</p>
          <p className="card-text mb-1"><strong>Tel:</strong> {contact.phone}</p>
          <p className="card-text"><strong>Dir:</strong> {contact.address}</p>
        </div>
        <div className="btn-group-vertical">
          {['Editar','Eliminar'].map((label,i) => (
            <OverlayTrigger key={i} placement="left" overlay={<Tooltip>{label}</Tooltip>}>
              <button
                className={`btn btn-${label==='Editar'?'outline-success':'outline-danger'} neon-hover mb-1`}
                onClick={()=> label==='Editar' ? onEdit(contact) : onDelete(contact.id)}>
                {label}
              </button>
            </OverlayTrigger>
          ))}
        </div>
      </div>
    </div>
  );
}
export default ContactCard;