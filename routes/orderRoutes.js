const express = require('express');
const router = express.Router();
const { createOrder, getUserOrders, getOrderById, cancelOrder, getAllOrders, updateOrderStatus } = require('../controllers/orderController');
const { protect, admin } = require('../middlewares/authMiddleware');

router.route('/')
  .post(protect, createOrder)
  .get(protect, admin, getAllOrders); // Seul l'admin voit toutes les commandes

router.route('/myorders')
  .get(protect, getUserOrders); // L'utilisateur voit ses propres commandes

router.route('/:id/cancel')
  .put(protect, cancelOrder); // L'utilisateur peut annuler sa propre commande

router.route('/:id')
  .get(protect, getOrderById)
  .put(protect, admin, updateOrderStatus); // L'admin peut changer le statut

module.exports = router;
