const Product = require('../models/Product');
const Category = require('../models/Category');

exports.getInStockProducts = async (req, res, next) => {
  try {
    const products = await Product.findAll({
      include: [{ model: Category, attributes: ['id', 'name'] }],
      where: { inStock: true }
    });
    res.json({ success: true, count: products.length, data: products });
  } catch (error) {
    next(error);
  }
};

exports.getProducts = async (req, res, next) => {
  try {
    const products = await Product.findAll({
      include: [{ model: Category, attributes: ['id', 'name'] }]
    });
    res.json({ success: true, count: products.length, data: products });
  } catch (error) {
    next(error);
  }
};

exports.getProductById = async (req, res, next) => {
  try {
    const product = await Product.findByPk(req.params.id, {
      include: [{ model: Category, attributes: ['id', 'name'] }]
    });
    if (!product) {
      return res.status(404).json({ success: false, message: 'Produit non trouvé' });
    }
    res.json({ success: true, data: product });
  } catch (error) {
    next(error);
  }
};

exports.createProduct = async (req, res, next) => {
  try {
    const { name, description, price, inStock, unit, categoryId } = req.body;
    let imageUrl = null;

    if (req.file) {
      imageUrl = req.file.path.replace(/\\/g, '/');
    }

    const parsedInStock = inStock === undefined ? true : (inStock === 'true' || inStock === true);
    let parsedPricingTiers = [];
    if (req.body.pricingTiers) {
      try { parsedPricingTiers = JSON.parse(req.body.pricingTiers); } catch { parsedPricingTiers = [] }
    }

    const product = await Product.create({
      name,
      description,
      price,
      inStock: parsedInStock,
      unit: unit || null,
      pricingTiers: parsedPricingTiers,
      categoryId,
      imageUrl
    });

    res.status(201).json({ success: true, data: product });
  } catch (error) {
    next(error);
  }
};

exports.updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Produit non trouvé' });
    }

    const { name, description, price, inStock, unit, categoryId } = req.body;
    let imageUrl = product.imageUrl;

    if (req.file) {
      imageUrl = req.file.path.replace(/\\/g, '/');
    }

    const parsedInStockUpdate = inStock === undefined ? product.inStock : (inStock === 'true' || inStock === true);
    let parsedPricingTiersUpdate = product.pricingTiers || [];
    if (req.body.pricingTiers) {
      try { parsedPricingTiersUpdate = JSON.parse(req.body.pricingTiers); } catch { parsedPricingTiersUpdate = product.pricingTiers || [] }
    }

    await product.update({
      name,
      description,
      price,
      inStock: parsedInStockUpdate,
      pricingTiers: parsedPricingTiersUpdate,
      unit: unit || product.unit,
      categoryId,
      imageUrl
    });

    res.json({ success: true, data: product });
  } catch (error) {
    next(error);
  }
};

exports.deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Produit non trouvé' });
    }
    await product.destroy();
    res.json({ success: true, message: 'Produit supprimé avec succès' });
  } catch (error) {
    next(error);
  }
};

exports.markNotInStock = async (req, res, next) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Produit non trouvé' });
    }
    await product.update({ inStock: false });
    res.json({ success: true, message: 'Produit marqué comme non disponible' });
  } catch (error) {
    next(error);
  }
};
