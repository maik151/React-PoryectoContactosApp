// src/components/ContactForm.jsx
import React, { useState, useEffect } from 'react';

const initialForm = { name: '', email: '', phone: '', address: '', photo: '' };

function ContactForm({ onAdd, onUpdate, contactToEdit, cancelEdit }) {
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (contactToEdit) setForm(contactToEdit);
    else setForm(initialForm);
  }, [contactToEdit]);

  const handleChange = e => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleFileChange = e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setForm(prev => ({ ...prev, photo: reader.result }));
    reader.readAsDataURL(file);
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      alert('Nombre y email son obligatorios');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(form.email)) {
      alert('Email inválido');
      return;
    }
    contactToEdit ? onUpdate(form) : onAdd(form);
    setForm(initialForm);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="row g-2 align-items-end animate__animated animate__fadeInDown"
    >
      <div className="col-md-3 animate__animated animate__fadeInLeft">
        <label className="form-label">Nombre</label>
        <input
          type="text"
          className="form-control"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
        />
      </div>
      <div className="col-md-3 animate__animated animate__fadeInLeft animate__delay-1s">
        <label className="form-label">Email</label>
        <input
          type="email"
          className="form-control"
          name="email"
          value={form.email}
          onChange={handleChange}
          required
        />
      </div>
      <div className="col-md-2 animate__animated animate__fadeInUp animate__delay-2s">
        <label className="form-label">Teléfono</label>
        <input
          type="text"
          className="form-control"
          name="phone"
          value={form.phone}
          onChange={handleChange}
        />
      </div>
      <div className="col-md-2 animate__animated animate__fadeInUp animate__delay-2s">
        <label className="form-label">Dirección</label>
        <input
          type="text"
          className="form-control"
          name="address"
          value={form.address}
          onChange={handleChange}
        />
      </div>
      <div className="col-md-2 animate__animated animate__fadeInRight animate__delay-3s">
        <label className="form-label">Foto</label>
        <input
          type="file"
          accept="image/*"
          className="form-control"
          onChange={handleFileChange}
        />
      </div>

      {form.photo && (
        <div className="col-12 mb-2 animate__animated animate__zoomIn">
          <img
            src={form.photo}
            alt="Foto de contacto"
            className="img-thumbnail"
            style={{ width: '100px', height: '100px', objectFit: 'cover' }}
          />
        </div>
      )}

      <div className="col-md-1 d-grid animate__animated animate__fadeInUp animate__delay-4s">
        <button type="submit" className="btn btn-primary">
          {contactToEdit ? 'Actualizar' : 'Agregar'}
        </button>
      </div>
      {contactToEdit && (
        <div className="col-12 mt-2 animate__animated animate__fadeInUp animate__delay-4s">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={cancelEdit}
          >
            Cancelar
          </button>
        </div>
      )}
    </form>
  );
}

export default ContactForm;
