// src/App.jsx
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import React, { useState, useEffect } from 'react';
import {
  getContacts,
  createContact,
  updateContact,
  deleteContact
} from './services/contactService';
import ContactForm from './componentsContacts/ContactForm';
import confetti from 'canvas-confetti';
import ContactList from './componentsContacts/ContactList';
import ConfirmModal from './componentsContacts/ConfirmModal';
import SearchBar from './componentsContacts/SearchBar';
import FilterSort from './componentsContacts/FilterSort';
import ExportCSVButton from './componentsContacts/ExportCSVButton';
import SideDrawer from './componentsContacts/SideDrawer';
import AppNavbar from './componentsContacts/navBar';

function App() {
  const [allContacts, setAllContacts] = useState([]);
  const [displayContacts, setDisplayContacts] = useState([]);
  const [dark, setDark] = useState(false);
  const [contactToEdit, setContactToEdit] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [drawerContact, setDrawerContact] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Apply dark mode class on <body>
  useEffect(() => {
    document.body.classList.toggle('dark', dark);
  }, [dark]);

  // Fetch all contacts
  const fetchAll = async () => {
    const all = await getContacts();
    setAllContacts(all);
    setDisplayContacts(all);
  };

  useEffect(() => {
    fetchAll();
  }, []);

  // Handlers
  const handleAdd = async contact => {
    await createContact(contact);
    await fetchAll();
    toast.success('Contacto agregado 👍');
    confetti();
  };

  const handleUpdate = async contact => {
    await updateContact(contact);
    setContactToEdit(null);
    await fetchAll();
    toast.info('Contacto actualizado ✏️');
  };

  const handleDelete = async id => {
    await deleteContact(id);
    setShowDeleteModal(false);
    await fetchAll();
    toast.error('Contacto eliminado 🚀');
  };

  const openDeleteModal = id => {
    setDeleteId(id);
    setShowDeleteModal(true);
  };

  const cancelDelete = () => {
    setShowDeleteModal(false);
    setDeleteId(null);
  };

  const openDrawer = contact => {
    setDrawerContact(contact);
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    setDrawerContact(null);
    setDrawerOpen(false);
  };

  return (
    <>
      <AppNavbar dark={dark} toggleDark={() => setDark(d => !d)} />

      <div className="container py-4 animate__animated animate__fadeIn">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="animate__animated animate__fadeInDown">Mis Contactos</h1>
          <div className="d-flex">
            <div className="me-2 animate__animated animate__bounceIn">
              {/* Theme toggle moved to Navbar */}
            </div>
            <div className="animate__animated animate__bounceIn animate__delay-1s">
              <ExportCSVButton contacts={displayContacts} />
            </div>
          </div>
        </div>

        <div className="animate__animated animate__fadeInUp mb-4">
          <ContactForm
            onAdd={handleAdd}
            onUpdate={handleUpdate}
            contactToEdit={contactToEdit}
            cancelEdit={() => setContactToEdit(null)}
          />
        </div>

        <div className="my-4">
          <div className="row animate__animated animate__fadeInDown">
            <div className="col-12">
              <SearchBar
                allContacts={allContacts}
                setDisplayContacts={setDisplayContacts}
              />
            </div>
          </div>
          <div className="row mt-2 animate__animated animate__fadeInDown animate__delay-1s">
            <div className="col-auto">
              <FilterSort
                allContacts={allContacts}
                setDisplayContacts={setDisplayContacts}
              />
            </div>
          </div>
        </div>

        <div className="animate__animated animate__fadeInUp animate__delay-2s">
          <ContactList
            contacts={displayContacts}
            onEdit={contact => {
              setContactToEdit(contact);
              openDrawer(contact);
            }}
            onDelete={openDeleteModal}
          />
        </div>

        {showDeleteModal && (
          <div className="animate__animated animate__zoomIn animate__delay-2s">
            <ConfirmModal
              show={showDeleteModal}
              message="¿Estás seguro de que deseas eliminar este contacto?"
              onConfirm={() => handleDelete(deleteId)}
              onCancel={cancelDelete}
            />
          </div>
        )}
      </div>

      <SideDrawer
        show={drawerOpen}
        onHide={closeDrawer}
        contact={drawerContact}
      />

      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}

export default App;