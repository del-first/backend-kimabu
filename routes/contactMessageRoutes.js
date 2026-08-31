const express = require('express');
const router = express.Router();
const { submitMessage, getMessages, markAsRead, deleteMessage } = require('../controllers/contactMessageController');
const { protect, admin } = require('../middlewares/authMiddleware');

// Route publique : soumission du formulaire de contact
router.post('/', submitMessage);

// Routes admin
router.get('/', protect, admin, getMessages);
router.put('/:id/read', protect, admin, markAsRead);
router.delete('/:id', protect, admin, deleteMessage);

module.exports = router;
