const HealthRecord = require('../models/HealthRecord');
const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/errorResponse');

// @desc      Get all health records
// @route     GET /api/health/records
// @access    Private
exports.getHealthRecords = asyncHandler(async (req, res, next) => {
  const records = await HealthRecord.find({ user: req.user.id });

  res.status(200).json({
    success: true,
    count: records.length,
    data: records
  });
});

// @desc      Get single health record
// @route     GET /api/health/records/:id
// @access    Private
exports.getHealthRecord = asyncHandler(async (req, res, next) => {
  const record = await HealthRecord.findOne({
    _id: req.params.id,
    user: req.user.id
  });

  if (!record) {
    return next(
      new ErrorResponse(`No health record found with id of ${req.params.id}`, 404)
    );
  }

  res.status(200).json({
    success: true,
    data: record
  });
});

// @desc      Create new health record
// @route     POST /api/health/records
// @access    Private
exports.createHealthRecord = asyncHandler(async (req, res, next) => {
  req.body.user = req.user.id;

  const record = await HealthRecord.create(req.body);

  res.status(201).json({
    success: true,
    data: record
  });
});

// @desc      Update health record
// @route     PUT /api/health/records/:id
// @access    Private
exports.updateHealthRecord = asyncHandler(async (req, res, next) => {
  let record = await HealthRecord.findOne({
    _id: req.params.id,
    user: req.user.id
  });

  if (!record) {
    return next(
      new ErrorResponse(`No health record found with id of ${req.params.id}`, 404)
    );
  }

  record = await HealthRecord.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });

  res.status(200).json({
    success: true,
    data: record
  });
});

// @desc      Delete health record
// @route     DELETE /api/health/records/:id
// @access    Private
exports.deleteHealthRecord = asyncHandler(async (req, res, next) => {
  const record = await HealthRecord.findOne({
    _id: req.params.id,
    user: req.user.id
  });

  if (!record) {
    return next(
      new ErrorResponse(`No health record found with id of ${req.params.id}`, 404)
    );
  }

  await record.remove();

  res.status(200).json({
    success: true,
    data: {}
  });
});