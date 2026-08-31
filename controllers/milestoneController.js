const Milestone = require('../models/Milestone');

exports.getMilestones = async (req, res, next) => {
  try {
    const milestones = await Milestone.findAll({ order: [['year', 'ASC'], ['order', 'ASC']] });
    res.json({ success: true, count: milestones.length, data: milestones });
  } catch (error) {
    next(error);
  }
};

exports.getMilestoneById = async (req, res, next) => {
  try {
    const milestone = await Milestone.findByPk(req.params.id);
    if (!milestone) {
      return res.status(404).json({ success: false, message: 'Jalon non trouvé' });
    }
    res.json({ success: true, data: milestone });
  } catch (error) {
    next(error);
  }
};

exports.createMilestone = async (req, res, next) => {
  try {
    const { year, event, order } = req.body;
    const milestone = await Milestone.create({ year, event, order: order || 0 });
    res.status(201).json({ success: true, data: milestone });
  } catch (error) {
    next(error);
  }
};

exports.updateMilestone = async (req, res, next) => {
  try {
    const milestone = await Milestone.findByPk(req.params.id);
    if (!milestone) {
      return res.status(404).json({ success: false, message: 'Jalon non trouvé' });
    }
    const { year, event, order } = req.body;
    await milestone.update({ year, event, order });
    res.json({ success: true, data: milestone });
  } catch (error) {
    next(error);
  }
};

exports.deleteMilestone = async (req, res, next) => {
  try {
    const milestone = await Milestone.findByPk(req.params.id);
    if (!milestone) {
      return res.status(404).json({ success: false, message: 'Jalon non trouvé' });
    }
    await milestone.destroy();
    res.json({ success: true, message: 'Jalon supprimé avec succès' });
  } catch (error) {
    next(error);
  }
};
