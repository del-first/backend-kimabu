const CompanyInfo = require("../models/CompanyInfo");
const Product = require("../models/Product");

// On s'assure qu'il y a toujours un ID 1
const initCompanyInfo = async () => {
  let info = await CompanyInfo.findOne();
  if (!info) {
    info = await CompanyInfo.create({
      yearsOfExperience: 10,
      satisfiedClients: 500,
      territoryCovered: "15+",
    });
  }
  return info;
};

exports.getCompanyInfo = async (req, res, next) => {
  try {
    const info = await initCompanyInfo();

    // Calculer le nombre de produits disponibles
    const availableProductsCount = await Product.count({ where: { inStock: true } });

    const data = info.toJSON();
    data.availableProducts = availableProductsCount; // Ajout dynamique

    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

exports.updateCompanyInfo = async (req, res, next) => {
  try {
    const info = await initCompanyInfo();
    await info.update(req.body);
    res.json({ success: true, data: info });
  } catch (error) {
    next(error);
  }
};
