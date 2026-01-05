const express = require('express');
const router = express.Router();
const {
  getJobs,
  getJobById,
  createJob,
  getMyJobs,
  updateJob,
  deleteJob,
} = require('../controllers/jobController');
const { protect } = require('../middleware/authMiddleware');
const { roleCheck } = require('../middleware/roleMiddleware');

router.route('/').get(getJobs);
router.route('/:id').get(getJobById);
router.route('/').post(protect, roleCheck('employer'), createJob);
router.route('/my-jobs').get(protect, roleCheck('employer'), getMyJobs);
router.route('/:id').put(protect, roleCheck('employer'), updateJob);
router.route('/:id').delete(protect, roleCheck('employer'), deleteJob);

module.exports = router;
