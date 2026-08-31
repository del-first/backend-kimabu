const Publication = require('../models/Publication');
const User = require('../models/User');

exports.getPublications = async (req, res, next) => {
  try {
    const publications = await Publication.findAll({
      include: [{ model: User, as: 'author', attributes: ['id', 'firstName', 'lastName'] }],
      order: [['publishedAt', 'DESC']]
    });
    res.json({ success: true, count: publications.length, data: publications });
  } catch (error) {
    next(error);
  }
};

exports.getPublicationById = async (req, res, next) => {
  try {
    const publication = await Publication.findByPk(req.params.id, {
      include: [{ model: User, as: 'author', attributes: ['id', 'firstName', 'lastName'] }]
    });
    if (!publication) {
      return res.status(404).json({ success: false, message: 'Publication non trouvée' });
    }
    res.json({ success: true, data: publication });
  } catch (error) {
    next(error);
  }
};

exports.createPublication = async (req, res, next) => {
  try {
    const { title, summary, content, category, publishedAt } = req.body;
    let imageUrl = null;

    if (req.file) {
      imageUrl = req.file.path.replace(/\\/g, '/');
    }

    const publication = await Publication.create({
      title,
      summary,
      content,
      category,
      imageUrl,
      publishedAt: publishedAt || new Date(),
      authorId: req.user.id
    });

    res.status(201).json({ success: true, data: publication });
  } catch (error) {
    next(error);
  }
};

exports.updatePublication = async (req, res, next) => {
  try {
    const publication = await Publication.findByPk(req.params.id);
    if (!publication) {
      return res.status(404).json({ success: false, message: 'Publication non trouvée' });
    }

    const { title, summary, content, category, publishedAt } = req.body;
    let imageUrl = publication.imageUrl;

    if (req.file) {
      imageUrl = req.file.path.replace(/\\/g, '/');
    }

    await publication.update({
      title,
      summary,
      content,
      category,
      imageUrl,
      publishedAt
    });

    res.json({ success: true, data: publication });
  } catch (error) {
    next(error);
  }
};

exports.deletePublication = async (req, res, next) => {
  try {
    const publication = await Publication.findByPk(req.params.id);
    if (!publication) {
      return res.status(404).json({ success: false, message: 'Publication non trouvée' });
    }
    await publication.destroy();
    res.json({ success: true, message: 'Publication supprimée avec succès' });
  } catch (error) {
    next(error);
  }
};
