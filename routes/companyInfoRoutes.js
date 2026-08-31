const express = require('express');
const router = express.Router();
const { getCompanyInfo, updateCompanyInfo } = require('../controllers/companyInfoController');
const { protect, admin } = require('../middlewares/authMiddleware');

router.route('/')
  .get(getCompanyInfo)
  .put(protect, admin, updateCompanyInfo);

module.exports = router;
