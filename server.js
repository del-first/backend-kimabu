require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const sequelize = require("./config/database");
const errorHandler = require("./utils/errorHandler");

// Chargement des modèles pour initialiser les relations
require("./models/Category");
require("./models/Product");
require("./models/Order");
require("./models/OrderItem");
require("./models/ActivityDomain");
require("./models/CompanyInfo");
require("./models/Publication");
require("./models/ContactMessage");
require("./models/Milestone");
require("./models/TeamMember");

// Importation des routes
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");
const activityDomainRoutes = require("./routes/activityDomainRoutes");
const companyInfoRoutes = require("./routes/companyInfoRoutes");
const publicationRoutes = require("./routes/publicationRoutes");
const contactMessageRoutes = require("./routes/contactMessageRoutes");
const milestoneRoutes = require("./routes/milestoneRoutes");
const teamMemberRoutes = require("./routes/teamMemberRoutes");

const app = express();

// Middlewares
// Allow CORS for all origins and methods
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rendre le dossier uploads public pour accéder aux avatars
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/activity-domains", activityDomainRoutes);
app.use("/api/company-info", companyInfoRoutes);
app.use("/api/publications", publicationRoutes);
app.use("/api/contact-messages", contactMessageRoutes);
app.use("/api/milestones", milestoneRoutes);
app.use("/api/team-members", teamMemberRoutes);

app.get("/", (req, res) => {
  res.send("Bienvenue sur l'API Kimabu Portal");
});

// Gestion des erreurs
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
const HOST = '0.0.0.0';

// Connexion à la base de données et démarrage du serveur
sequelize
  .sync({}) // alter: true permet de modifier les tables existantes pour correspondre au modèle sans perdre les données
  .then(() => {
    console.log("Connexion à la base de données établie avec succès.");
    app.listen(PORT, HOST, () => {
      console.log(`Serveur démarré sur http://localhost:${PORT}`);
      console.log(`Serveur accessible sur le réseau : http://192.168.88.241:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Impossible de se connecter à la base de données:", err);
  });
