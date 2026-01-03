import React from 'react';
import ContactItem from './ContactItem';

const ContactList = ({ contacts, loading, onDelete, onSort, sortConfig }) => {
  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner"></div>
        <p>Loading contacts...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="list-header">
        <h2>
          📋 Contact List
          <span className="contact-count">{contacts.length}</span>
        </h2>
        
        <div className="sort-buttons">
          <button
            className={`sort-btn ${sortConfig.key === 'name' ? 'active' : ''}`}
            onClick={() => onSort('name')}
          >
            Name {sortConfig.key === 'name' && (sortConfig.order === 'asc' ? '↑' : '↓')}
          </button>
          <button
            className={`sort-btn ${sortConfig.key === 'createdAt' ? 'active' : ''}`}
            onClick={() => onSort('createdAt')}
          >
            Date {sortConfig.key === 'createdAt' && (sortConfig.order === 'asc' ? '↑' : '↓')}
          </button>
        </div>
      </div>

      {contacts.length === 0 ? (
        <div className="empty-state">
          <div className="icon">📭</div>
          <h3>No contacts yet</h3>
          <p>Add your first contact using the form</p>
        </div>
      ) : (
        <table className="contact-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Message</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {contacts.map((contact) => (
              <ContactItem
                key={contact._id}
                contact={contact}
                onDelete={onDelete}
              />
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ContactList;
