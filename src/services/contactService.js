// src/services/contactService.js

// Key used in localStorage
const STORAGE_KEY = 'myContacts';

// Simulate network latency (milliseconds)
const delay = ms => new Promise(res => setTimeout(res, ms));

/**
 * Retrieve all contacts from localStorage.
 * @returns {Promise<Array<Object>>} Array of contact objects
 */
export async function getContacts() {
  await delay(200);
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

/**
 * Create a new contact and save it.
 * If the contact has no `id`, a timestamp-based id is assigned.
 * @param {Object} contact - Contact data ({ name, email, phone, address, ... })
 * @returns {Promise<Object>} The created contact (with id)
 */
export async function createContact(contact) {
  await delay(200);
  const contacts = await getContacts();
  const newContact = {
    ...contact,
    id: contact.id ?? Date.now(),
  };
  const updated = [...contacts, newContact];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return newContact;
}

/**
 * Update an existing contact by id.
 * @param {Object} updatedContact - Contact data including its `id`
 * @returns {Promise<Object>} The updated contact
 */
export async function updateContact(updatedContact) {
  await delay(200);
  const contacts = await getContacts();
  const updated = contacts.map(c =>
    c.id === updatedContact.id ? { ...c, ...updatedContact } : c
  );
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updatedContact;
}

/**
 * Delete a contact by its id.
 * @param {number|string} id - The id of the contact to delete
 * @returns {Promise<number|string>} The id of the deleted contact
 */
export async function deleteContact(id) {
  await delay(200);
  const contacts = await getContacts();
  const updated = contacts.filter(c => c.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return id;
}
