const User = require('../models/User');

// @desc    Get all employers
// @route   GET /api/admin/employers
// @access  Private (Admin)
const getEmployers = async (req, res) => {
  try {
    const employers = await User.find({ role: 'employer' }).select('-password');
    res.json(employers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Verify employer
// @route   PUT /api/admin/employers/:id/verify
// @access  Private (Admin)
const verifyEmployer = async (req, res) => {
  try {
    const employer = await User.findById(req.params.id);

    if (!employer || employer.role !== 'employer') {
      return res.status(404).json({ message: 'Employer not found' });
    }

    employer.isVerified = true;
    await employer.save();

    res.json({ message: 'Employer verified successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Reject employer
// @route   PUT /api/admin/employers/:id/reject
// @access  Private (Admin)
const rejectEmployer = async (req, res) => {
  try {
    const employer = await User.findById(req.params.id);

    if (!employer || employer.role !== 'employer') {
      return res.status(404).json({ message: 'Employer not found' });
    }

    employer.isVerified = false;
    await employer.save();

    res.json({ message: 'Employer rejected successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getEmployers,
  verifyEmployer,
  rejectEmployer,
};
