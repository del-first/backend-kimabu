const TeamMember = require('../models/TeamMember');

exports.getTeamMembers = async (req, res, next) => {
  try {
    const members = await TeamMember.findAll({ order: [['order', 'ASC'], ['createdAt', 'ASC']] });
    res.json({ success: true, count: members.length, data: members });
  } catch (error) {
    next(error);
  }
};

exports.getTeamMemberById = async (req, res, next) => {
  try {
    const member = await TeamMember.findByPk(req.params.id);
    if (!member) {
      return res.status(404).json({ success: false, message: 'Membre non trouvé' });
    }
    res.json({ success: true, data: member });
  } catch (error) {
    next(error);
  }
};

exports.createTeamMember = async (req, res, next) => {
  try {
    const { name, role, bio, order } = req.body;
    let imageUrl = null;
    if (req.file) {
      imageUrl = req.file.path.replace(/\\/g, '/');
    }
    const member = await TeamMember.create({ name, role, bio, imageUrl, order: order || 0 });
    res.status(201).json({ success: true, data: member });
  } catch (error) {
    next(error);
  }
};

exports.updateTeamMember = async (req, res, next) => {
  try {
    const member = await TeamMember.findByPk(req.params.id);
    if (!member) {
      return res.status(404).json({ success: false, message: 'Membre non trouvé' });
    }
    const { name, role, bio, order } = req.body;
    let imageUrl = member.imageUrl;
    if (req.file) {
      imageUrl = req.file.path.replace(/\\/g, '/');
    }
    await member.update({ name, role, bio, imageUrl, order });
    res.json({ success: true, data: member });
  } catch (error) {
    next(error);
  }
};

exports.deleteTeamMember = async (req, res, next) => {
  try {
    const member = await TeamMember.findByPk(req.params.id);
    if (!member) {
      return res.status(404).json({ success: false, message: 'Membre non trouvé' });
    }
    await member.destroy();
    res.json({ success: true, message: 'Membre supprimé avec succès' });
  } catch (error) {
    next(error);
  }
};
