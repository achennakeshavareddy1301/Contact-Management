import React, { useState, useEffect } from 'react';
import ContactForm from './components/ContactForm';
import ContactList from './components/ContactList';
import Toast from './components/Toast';
import './App.css';

const API_URL = 'http://localhost:5000/api/contacts';

function App() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState({ show: false, message: '', type: '' });
  const [sortConfig, setSortConfig] = useState({ key: 'createdAt', order: 'desc' });

  // Fetch contacts from API
  const fetchContacts = async () => {
    try {
      const response = await fetch(
        `${API_URL}?sortBy=${sortConfig.key}&order=${sortConfig.order}`
      );
      const data = await response.json();
      if (data.success) {
        setContacts(data.data);
      }
    } catch (error) {
      showToast('Failed to fetch contacts', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, [sortConfig]);

  // Show toast notification
  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: '' }), 3000);
  };

  // Add new contact
  const addContact = async (contactData) => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(contactData),
      });
      const data = await response.json();
      
      if (data.success) {
        setContacts([data.data, ...contacts]);
        showToast('Contact added successfully!', 'success');
        return true;
      } else {
        showToast(data.errors?.join(', ') || 'Failed to add contact', 'error');
        return false;
      }
    } catch (error) {
      showToast('Failed to add contact', 'error');
      return false;
    }
  };

  // Delete contact
  const deleteContact = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });
      const data = await response.json();
      
      if (data.success) {
        setContacts(contacts.filter((contact) => contact._id !== id));
        showToast('Contact deleted successfully!', 'success');
      } else {
        showToast('Failed to delete contact', 'error');
      }
    } catch (error) {
      showToast('Failed to delete contact', 'error');
    }
  };

  // Handle sorting
  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      order: prev.key === key && prev.order === 'asc' ? 'desc' : 'asc',
    }));
  };

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>📇 Contact Management</h1>
          <p>Manage your contacts efficiently</p>
        </header>

        <div className="main-content">
          <div className="form-section">
            <ContactForm onSubmit={addContact} />
          </div>

          <div className="list-section">
            <ContactList
              contacts={contacts}
              loading={loading}
              onDelete={deleteContact}
              onSort={handleSort}
              sortConfig={sortConfig}
            />
          </div>
        </div>
      </div>

      {toast.show && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast({ show: false, message: '', type: '' })}
        />
      )}
    </div>
  );
}

export default App;
