const express = require('express');
const router = express.Router();
const {
  applyForJob,
  getMyApplications,
  getApplicationsForMyJobs,
  updateApplicationStatus,
} = require('../controllers/applicationController');
const { protect } = require('../middleware/authMiddleware');
const { roleCheck } = require('../middleware/roleMiddleware');

router.route('/:jobId/apply').post(protect, roleCheck('student'), applyForJob);
router.route('/my-applications').get(protect, roleCheck('student'), getMyApplications);
router.route('/my-jobs').get(protect, roleCheck('employer'), getApplicationsForMyJobs);
router.route('/:id/status').put(protect, roleCheck('employer'), updateApplicationStatus);

module.exports = router;
