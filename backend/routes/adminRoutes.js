const express = require('express');
const router = express.Router();
const {
  getEmployers,
  verifyEmployer,
  rejectEmployer,
} = require('../controllers/adminController');
const { protect } = require('../middleware/authMiddleware');
const { roleCheck } = require('../middleware/roleMiddleware');

router.route('/employers').get(protect, roleCheck('admin'), getEmployers);
router.route('/employers/:id/verify').put(protect, roleCheck('admin'), verifyEmployer);
router.route('/employers/:id/reject').put(protect, roleCheck('admin'), rejectEmployer);

module.exports = router;
