const Order = require('../models/Order');
const OrderItem = require('../models/OrderItem');
const Product = require('../models/Product');
const User = require('../models/User');
const sequelize = require('../config/database');

exports.createOrder = async (req, res, next) => {
  const transaction = await sequelize.transaction();
  try {
    const { orderItems, shippingAddress, price } = req.body;

    if (!orderItems || orderItems.length === 0) {
      return res.status(400).json({ success: false, message: 'Aucun article dans la commande' });
    }

    let totalPrice = 0;
    const itemsData = [];

    // Vérifier les prix et les stocks
    for (let i = 0; i < orderItems.length; i++) {
      const item = orderItems[i];
      const product = await Product.findByPk(item.productId, { transaction });

      if (!product) {
        throw new Error(`Produit non trouvé: ID ${item.productId}`);
      }

      if (!product.inStock) {
        throw new Error(`Produit indisponible (rupture): ${product.name}`);
      }

      const itemPrice = parseFloat(orderItems[i].price);
      totalPrice += itemPrice * item.quantity;

      // No stock quantities tracked anymore — availability is boolean `inStock`

      itemsData.push({
        productId: product.id,
        quantity: item.quantity,
        price: itemPrice
      });
    }

    // Créer la commande globale
    const order = await Order.create({
      userId: req.user.id,
      totalPrice,
      status: 'En attente',
      shippingAddress
    }, { transaction });

    // Créer les articles de commande
    for (let i = 0; i < itemsData.length; i++) {
      await OrderItem.create({
        orderId: order.id,
        productId: itemsData[i].productId,
        quantity: itemsData[i].quantity,
        price: itemsData[i].price
      }, { transaction });
    }

    await transaction.commit();

    res.status(201).json({ success: true, data: order });
  } catch (error) {
    await transaction.rollback();
    // Passe l'erreur au gestionnaire global ou renvoie une 400
    res.status(400).json({ success: false, message: error.message });
  }
};

exports.getUserOrders = async (req, res, next) => {
  try {
    const orders = await Order.findAll({
      where: { userId: req.user.id },
      include: [{
        model: OrderItem,
        include: [{ model: Product, attributes: ['id', 'name', 'imageUrl'] }]
      }],
      order: [['createdAt', 'DESC']]
    });
    res.json({ success: true, count: orders.length, data: orders });
  } catch (error) {
    next(error);
  }
};

exports.getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findByPk(req.params.id, {
      include: [
        { model: User, attributes: ['id', 'firstName', 'lastName', 'email'] },
        {
          model: OrderItem,
          include: [{ model: Product, attributes: ['id', 'name', 'imageUrl'] }]
        }
      ]
    });

    if (!order) {
      return res.status(404).json({ success: false, message: 'Commande non trouvée' });
    }

    // Sécurité: Seul l'utilisateur propriétaire ou un Admin peut voir la commande
    if (order.userId !== req.user.id && req.user.role !== 'Admin') {
      return res.status(403).json({ success: false, message: 'Non autorisé' });
    }

    res.json({ success: true, data: order });
  } catch (error) {
    next(error);
  }
};

// --- CANCEL MY ORDER ---
exports.cancelOrder = async (req, res, next) => {
  try {
    const order = await Order.findByPk(req.params.id);

    if (!order) {
      return res.status(404).json({ success: false, message: 'Commande non trouvée' });
    }

    // Vérifier que l'utilisateur est le propriétaire de la commande
    if (order.userId !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Non autorisé' });
    }

    // Vérifier que la commande n'est pas déjà annulée ou complétée
    if (order.status === 'Annulée' || order.status === 'Completée') {
      return res.status(400).json({ success: false, message: `Impossible d'annuler une commande ${order.status.toLowerCase()}` });
    }

    order.status = 'Annulée';
    await order.save();

    res.json({ success: true, data: order });
  } catch (error) {
    next(error);
  }
};

// --- ADMIN ONLY ---
exports.getAllOrders = async (req, res, next) => {
  try {
    const orders = await Order.findAll({
      include: [
        { model: User, attributes: ['id', 'firstName', 'lastName', 'email', 'phone'] },
        {
          model: OrderItem,
          include: [{ model: Product, attributes: ['id', 'name', 'imageUrl'] }]
        }
      ],
      order: [['createdAt', 'DESC']]
    });
    res.json({ success: true, count: orders.length, data: orders });
  } catch (error) {
    next(error);
  }
};

exports.updateOrderStatus = async (req, res, next) => {
  try {
    const order = await Order.findByPk(req.params.id);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Commande non trouvée' });
    }

    order.status = req.body.status || order.status;
    await order.save();

    res.json({ success: true, data: order });
  } catch (error) {
    next(error);
  }
};
