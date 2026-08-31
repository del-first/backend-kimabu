const express = require('express');
const router = express.Router();
const { getDomains, getDomainById, createDomain, updateDomain, deleteDomain } = require('../controllers/activityDomainController');
const { protect, admin } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware');

router.route('/')
  .get(getDomains)
  .post(protect, admin, upload.single('image'), createDomain);

router.route('/:id')
  .get(getDomainById)
  .put(protect, admin, upload.single('image'), updateDomain)
  .delete(protect, admin, deleteDomain);

module.exports = router;
