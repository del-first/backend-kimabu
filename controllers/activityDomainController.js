const ActivityDomain = require("../models/ActivityDomain");

exports.getDomains = async (req, res, next) => {
  try {
    const domains = await ActivityDomain.findAll();
    res.json({ success: true, count: domains.length, data: domains });
  } catch (error) {
    next(error);
  }
};

exports.getDomainById = async (req, res, next) => {
  try {
    const domain = await ActivityDomain.findByPk(req.params.id);
    if (!domain) {
      return res
        .status(404)
        .json({ success: false, message: "Domaine non trouvé" });
    }
    res.json({ success: true, data: domain });
  } catch (error) {
    next(error);
  }
};

exports.createDomain = async (req, res, next) => {
  try {
    const { title, description } = req.body;
    let imageUrl = null;

    if (req.file) {
      imageUrl = req.file.path.replace(/\\/g, "/");
    }

    const domain = await ActivityDomain.create({
      title,
      description,
      imageUrl,
    });
    res.status(201).json({ success: true, data: domain });
  } catch (error) {
    next(error);
  }
};

exports.updateDomain = async (req, res, next) => {
  try {
    const domain = await ActivityDomain.findByPk(req.params.id);
    if (!domain) {
      return res
        .status(404)
        .json({ success: false, message: "Domaine non trouvé" });
    }

    const { title, description } = req.body;
    let imageUrl = domain.imageUrl;

    if (req.file) {
      imageUrl = req.file.path.replace(/\\/g, "/");
    }

    await domain.update({ title, description, imageUrl });
    res.json({ success: true, data: domain });
  } catch (error) {
    next(error);
  }
};

exports.deleteDomain = async (req, res, next) => {
  try {
    const domain = await ActivityDomain.findByPk(req.params.id);
    if (!domain) {
      return res
        .status(404)
        .json({ success: false, message: "Domaine non trouvé" });
    }
    await domain.destroy();
    res.json({ success: true, message: "Domaine supprimé avec succès" });
  } catch (error) {
    next(error);
  }
};
