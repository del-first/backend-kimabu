const express = require('express');
const router = express.Router();
const { getMilestones, getMilestoneById, createMilestone, updateMilestone, deleteMilestone } = require('../controllers/milestoneController');
const { protect, admin } = require('../middlewares/authMiddleware');

router.route('/')
  .get(getMilestones)
  .post(protect, admin, createMilestone);

router.route('/:id')
  .get(getMilestoneById)
  .put(protect, admin, updateMilestone)
  .delete(protect, admin, deleteMilestone);

module.exports = router;
