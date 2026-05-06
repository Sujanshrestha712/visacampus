const express = require('express');
const router = express.Router();
const { submitContact, getContacts, updateContact, deleteContact } = require('../controllers/contactController');
const { protect, adminOnly } = require('../middleware/auth');

router.route('/')
    .post(submitContact)
    .get(protect, adminOnly, getContacts);

router.route('/:id')
    .put(protect, adminOnly, updateContact)
    .delete(protect, adminOnly, deleteContact);

module.exports = router;
