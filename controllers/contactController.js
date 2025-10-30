const Contact = require('../models/Contact');
const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/errorResponse');

// @desc      Get all contacts
// @route     GET /api/contact
// @access    Public (Admin only)
exports.getContacts = asyncHandler(async (req, res, next) => {
  const contacts = await Contact.find();

  res.status(200).json({
    success: true,
    count: contacts.length,
    data: contacts
  });
});

// @desc      Get single contact
// @route     GET /api/contact/:id
// @access    Public (Admin only)
exports.getContact = asyncHandler(async (req, res, next) => {
  const contact = await Contact.findById(req.params.id);

  if (!contact) {
    return next(
      new ErrorResponse(`No contact found with id of ${req.params.id}`, 404)
    );
  }

  res.status(200).json({
    success: true,
    data: contact
  });
});

// @desc      Create new contact
// @route     POST /api/contact
// @access    Public
exports.createContact = asyncHandler(async (req, res, next) => {
  const contact = await Contact.create(req.body);

  res.status(201).json({
    success: true,
    data: contact
  });
});

// @desc      Delete contact
// @route     DELETE /api/contact/:id
// @access    Public (Admin only)
exports.deleteContact = asyncHandler(async (req, res, next) => {
  const contact = await Contact.findById(req.params.id);

  if (!contact) {
    return next(
      new ErrorResponse(`No contact found with id of ${req.params.id}`, 404)
    );
  }

  await contact.remove();

  res.status(200).json({
    success: true,
    data: {}
  });
});