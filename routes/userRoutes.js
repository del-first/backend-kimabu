const express = require('express');
const router = express.Router();
const { getProfile, updateProfile, getAllUsers, deleteUser } = require('../controllers/userController');
const { protect, admin } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware');

// Routes protégées par authentification
router.route('/profile')
  .get(protect, getProfile)
  .put(protect, upload.single('avatar'), updateProfile);

// Routes réservées aux administrateurs
router.route('/')
  .get(protect, admin, getAllUsers);

router.route('/:id')
  .delete(protect, admin, deleteUser);

module.exports = router;
