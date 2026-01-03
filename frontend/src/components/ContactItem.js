import React from 'react';

const ContactItem = ({ contact, onDelete }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete ${contact.name}?`)) {
      onDelete(contact._id);
    }
  };

  return (
    <tr>
      <td data-label="Name" className="contact-name">
        {contact.name}
      </td>
      <td data-label="Email" className="contact-email">
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
      </td>
      <td data-label="Phone" className="contact-phone">
        <a href={`tel:${contact.phone}`}>{contact.phone}</a>
      </td>
      <td data-label="Message" className="contact-message">
        {contact.message || '-'}
      </td>
      <td data-label="Date" className="contact-date">
        {formatDate(contact.createdAt)}
      </td>
      <td data-label="Action">
        <button className="delete-btn" onClick={handleDelete}>
          🗑️ Delete
        </button>
      </td>
    </tr>
  );
};

export default ContactItem;
