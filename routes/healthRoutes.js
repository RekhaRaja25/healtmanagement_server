const express = require('express');
const {
  getHealthRecords,
  getHealthRecord,
  createHealthRecord,
  updateHealthRecord,
  deleteHealthRecord
} = require('../controllers/healthController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.route('/records')
  .get(protect, getHealthRecords)
  .post(protect, createHealthRecord);

router.route('/records/:id')
  .get(protect, getHealthRecord)
  .put(protect, updateHealthRecord)
  .delete(protect, deleteHealthRecord);

module.exports = router;