const express = require('express');
const router = express.Router();
const { getTeamMembers, getTeamMemberById, createTeamMember, updateTeamMember, deleteTeamMember } = require('../controllers/teamMemberController');
const { protect, admin } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware');

router.route('/')
  .get(getTeamMembers)
  .post(protect, admin, upload.single('image'), createTeamMember);

router.route('/:id')
  .get(getTeamMemberById)
  .put(protect, admin, upload.single('image'), updateTeamMember)
  .delete(protect, admin, deleteTeamMember);

module.exports = router;
