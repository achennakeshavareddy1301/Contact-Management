const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');

// @route   GET /api/contacts
// @desc    Get all contacts
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { sortBy, order } = req.query;
    let sortOptions = { createdAt: -1 }; // Default: newest first
    
    if (sortBy) {
      sortOptions = { [sortBy]: order === 'asc' ? 1 : -1 };
    }
    
    const contacts = await Contact.find().sort(sortOptions);
    res.json({
      success: true,
      count: contacts.length,
      data: contacts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
});

// @route   POST /api/contacts
// @desc    Create a new contact
// @access  Public
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;
    
    // Create new contact
    const contact = new Contact({
      name,
      email,
      phone,
      message
    });
    
    const savedContact = await contact.save();
    
    res.status(201).json({
      success: true,
      message: 'Contact created successfully',
      data: savedContact
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation Error',
        errors: messages
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
});

// @route   DELETE /api/contacts/:id
// @desc    Delete a contact
// @access  Public
router.delete('/:id', async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);
    
    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found'
      });
    }
    
    await Contact.findByIdAndDelete(req.params.id);
    
    res.json({
      success: true,
      message: 'Contact deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
});

module.exports = router;
