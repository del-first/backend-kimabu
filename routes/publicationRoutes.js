const express = require('express');
const router = express.Router();
const { getPublications, getPublicationById, createPublication, updatePublication, deletePublication } = require('../controllers/publicationController');
const { protect, admin } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware');

router.route('/')
  .get(getPublications)
  .post(protect, admin, upload.single('image'), createPublication);

router.route('/:id')
  .get(getPublicationById)
  .put(protect, admin, upload.single('image'), updatePublication)
  .delete(protect, admin, deletePublication);

module.exports = router;
