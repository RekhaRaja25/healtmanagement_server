const express = require('express');
const {
  getContacts,
  getContact,
  createContact,
  deleteContact
} = require('../controllers/contactController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.route('/')
  .get(protect, authorize('admin'), getContacts)
  .post(createContact);

router.route('/:id')
  .get(protect, authorize('admin'), getContact)
  .delete(protect, authorize('admin'), deleteContact);

module.exports = router;