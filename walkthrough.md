# Walkthrough Complet du Backend KimabuPortal

## Architecture Globale

L'API REST est structurée en architecture MVC avec Express + Sequelize + MySQL.

---

## Structure des Fichiers

```
backend/
├── server.js                         # Point d'entrée
├── .env                              # Variables d'environnement
├── package.json
├── config/
│   └── database.js                   # Connexion Sequelize
├── models/
│   ├── User.js
│   ├── Category.js
│   ├── Product.js
│   ├── Order.js
│   ├── OrderItem.js
│   ├── ActivityDomain.js
│   ├── CompanyInfo.js
│   ├── Publication.js
│   └── ContactMessage.js
├── controllers/
│   ├── authController.js
│   ├── userController.js
│   ├── categoryController.js
│   ├── productController.js
│   ├── orderController.js
│   ├── activityDomainController.js
│   ├── companyInfoController.js
│   ├── publicationController.js
│   └── contactMessageController.js
├── routes/
│   ├── authRoutes.js
│   ├── userRoutes.js
│   ├── categoryRoutes.js
│   ├── productRoutes.js
│   ├── orderRoutes.js
│   ├── activityDomainRoutes.js
│   ├── companyInfoRoutes.js
│   ├── publicationRoutes.js
│   └── contactMessageRoutes.js
├── middlewares/
│   ├── authMiddleware.js             # JWT protect + admin check
│   └── uploadMiddleware.js           # Multer (images, 5MB max)
└── utils/
    └── errorHandler.js
```

---

## Tableau des Endpoints API

### Authentification
| Méthode | Route | Accès | Description |
|---------|-------|-------|-------------|
| POST | `/api/auth/register` | Public | Inscription |
| POST | `/api/auth/login` | Public | Connexion (retourne JWT 10 ans) |

### Utilisateurs
| Méthode | Route | Accès | Description |
|---------|-------|-------|-------------|
| GET | `/api/users/profile` | User | Récupérer son profil |
| PUT | `/api/users/profile` | User | Modifier son profil (+ avatar) |
| GET | `/api/users/` | Admin | Lister tous les utilisateurs |
| DELETE | `/api/users/:id` | Admin | Supprimer un utilisateur |

### Catégories
| Méthode | Route | Accès | Description |
|---------|-------|-------|-------------|
| GET | `/api/categories/` | Public | Lister les catégories |
| POST | `/api/categories/` | Admin | Créer une catégorie |
| GET | `/api/categories/:id` | Public | Détail d'une catégorie |
| PUT | `/api/categories/:id` | Admin | Modifier une catégorie |
| DELETE | `/api/categories/:id` | Admin | Supprimer une catégorie |

### Produits / Appareils
| Méthode | Route | Accès | Description |
|---------|-------|-------|-------------|
| GET | `/api/products/` | Public | Lister tous les produits |
| POST | `/api/products/` | Admin | Créer un produit (+ image) |
| GET | `/api/products/:id` | Public | Détail d'un produit |
| PUT | `/api/products/:id` | Admin | Modifier un produit |
| DELETE | `/api/products/:id` | Admin | Supprimer un produit |

### Commandes
| Méthode | Route | Accès | Description |
|---------|-------|-------|-------------|
| POST | `/api/orders/` | User | Passer une commande |
| GET | `/api/orders/myorders` | User | Mes commandes |
| GET | `/api/orders/:id` | User/Admin | Détail d'une commande |
| GET | `/api/orders/` | Admin | Toutes les commandes |
| PUT | `/api/orders/:id` | Admin | Changer le statut |

### Domaines d'Activité
| Méthode | Route | Accès | Description |
|---------|-------|-------|-------------|
| GET | `/api/activity-domains/` | Public | Lister les domaines |
| POST | `/api/activity-domains/` | Admin | Créer un domaine (+ image) |
| PUT | `/api/activity-domains/:id` | Admin | Modifier un domaine |
| DELETE | `/api/activity-domains/:id` | Admin | Supprimer un domaine |

### Infos & Chiffres Clés
| Méthode | Route | Accès | Description |
|---------|-------|-------|-------------|
| GET | `/api/company-info/` | Public | Récupérer les infos + chiffres (dont produits disponibles calculé dynamiquement) |
| PUT | `/api/company-info/` | Admin | Mettre à jour les infos et réseaux sociaux |

### Publications / Actualités
| Méthode | Route | Accès | Description |
|---------|-------|-------|-------------|
| GET | `/api/publications/` | Public | Lister les publications |
| POST | `/api/publications/` | Admin | Créer une publication (+ image) |
| GET | `/api/publications/:id` | Public | Détail d'une publication |
| PUT | `/api/publications/:id` | Admin | Modifier une publication |
| DELETE | `/api/publications/:id` | Admin | Supprimer une publication |

### Messages de Contact
| Méthode | Route | Accès | Description |
|---------|-------|-------|-------------|
| POST | `/api/contact-messages/` | Public | Soumettre un message (enregistrement BD + envoi email Nodemailer) |
| GET | `/api/contact-messages/` | Admin | Lister tous les messages |
| PUT | `/api/contact-messages/:id/read` | Admin | Marquer comme lu |
| DELETE | `/api/contact-messages/:id` | Admin | Supprimer un message |

---

## Configuration Requise (.env)

> [!IMPORTANT]
> Pour activer l'envoi d'emails, remplacez les valeurs SMTP dans le fichier [.env](file:///d:/Own/New/KimabuPortal/backend/.env) avec vos vraies informations.

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=votre_email@gmail.com
SMTP_PASS=votre_mot_de_passe_app   # Mot de passe d'application Gmail
CONTACT_EMAIL=admin@kimabu.bi
```

> [!TIP]
> Pour Gmail, vous devez activer la **validation en 2 étapes** sur votre compte puis générer un **"Mot de passe d'application"** dans les paramètres de sécurité Google.

## Démarrage

```bash
cd backend
npm install       # installe toutes les dépendances (dont nodemailer)
npm run dev       # démarre en mode développement
```
