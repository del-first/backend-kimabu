const ContactMessage = require('../models/ContactMessage');
const nodemailer = require('nodemailer');

// Configuration du transporteur Nodemailer (à configurer avec les vrais identifiants dans .env)
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.example.com',
  port: process.env.SMTP_PORT || 587,
  secure: false, // true pour 465, false pour les autres ports
  auth: {
    user: process.env.SMTP_USER || 'user@example.com',
    pass: process.env.SMTP_PASS || 'password',
  },
});

exports.submitMessage = async (req, res, next) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    // 1. Enregistrer dans la base de données
    const contactMessage = await ContactMessage.create({
      name,
      email,
      phone,
      subject,
      message
    });

    // 2. Envoyer un email via Nodemailer
    const mailOptions = {
      from: `"${name}" <${email}>`,
      to: process.env.CONTACT_EMAIL || 'admin@kimabu.bi', // L'email de destination de Kimabu
      subject: `Nouveau Message de Contact : ${subject || 'Sans objet'}`,
      text: `Vous avez reçu un nouveau message de ${name} (${phone || 'Non renseigné'}).\n\nMessage:\n${message}`,
      html: `
        <h3>Nouveau Message de Contact</h3>
        <ul>
          <li><strong>Nom:</strong> ${name}</li>
          <li><strong>Email:</strong> ${email}</li>
          <li><strong>Téléphone:</strong> ${phone || 'Non renseigné'}</li>
          <li><strong>Sujet:</strong> ${subject || 'Sans objet'}</li>
        </ul>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `
    };

    // On envoie l'email en tâche de fond (on n'attend pas forcément le résultat pour répondre à l'utilisateur)
    transporter.sendMail(mailOptions).catch(err => {
      console.error("Erreur lors de l'envoi de l'email : ", err);
    });

    res.status(201).json({ success: true, data: contactMessage, message: "Votre message a bien été envoyé." });
  } catch (error) {
    next(error);
  }
};

// --- ADMIN ROUTES ---

exports.getMessages = async (req, res, next) => {
  try {
    const messages = await ContactMessage.findAll({ order: [['createdAt', 'DESC']] });
    res.json({ success: true, count: messages.length, data: messages });
  } catch (error) {
    next(error);
  }
};

exports.markAsRead = async (req, res, next) => {
  try {
    const message = await ContactMessage.findByPk(req.params.id);
    if (!message) {
      return res.status(404).json({ success: false, message: 'Message non trouvé' });
    }
    
    message.read = true;
    await message.save();

    res.json({ success: true, data: message });
  } catch (error) {
    next(error);
  }
};

exports.deleteMessage = async (req, res, next) => {
  try {
    const message = await ContactMessage.findByPk(req.params.id);
    if (!message) {
      return res.status(404).json({ success: false, message: 'Message non trouvé' });
    }
    await message.destroy();
    res.json({ success: true, message: 'Message supprimé' });
  } catch (error) {
    next(error);
  }
};
