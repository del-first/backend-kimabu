require('dotenv').config();
const bcrypt = require('bcrypt');
const sequelize = require('./config/database');
const User = require('./models/User');
const Category = require('./models/Category');
const Product = require('./models/Product');
const Publication = require('./models/Publication');
const Milestone = require('./models/Milestone');
const TeamMember = require('./models/TeamMember');

const CATEGORIES = [
  { name: 'jus-fruits', description: 'Jus de fruits' },
  { name: 'jus-canne', description: 'Jus de canne' },
  { name: 'charbon', description: 'Charbon' },
  { name: 'machines', description: 'Machines' },
  { name: 'foyers', description: 'Foyers' },
];

const INITIAL_PRODUCTS = [
  { name: "Jus d'ananas KIMABU", description: "Jus d'ananas 100% naturel, sans conservateurs ni additifs, pressé à froid.", price: 2000, categoryName: 'jus-fruits', imageUrl: 'https://picsum.photos/seed/ananas-kimabu/600/400', inStock: true },
  { name: 'Jus de mangue tropicale', description: 'Délicieux jus de mangue naturel, riche en vitamines A et C, sans sucre ajouté.', price: 1800, categoryName: 'jus-fruits', imageUrl: 'https://picsum.photos/seed/mangue-kimabu/600/400', inStock: true },
  { name: 'Jus de fruit de la passion', description: "Jus concentré de fruit de la passion, goût intense et exotique, 100% naturel.", price: 2500, categoryName: 'jus-fruits', imageUrl: 'https://picsum.photos/seed/passion-kimabu/600/400', inStock: true },
  { name: 'Jus mixte tropical', description: "Mélange d'ananas, mangue et fruit de la passion — une explosion de saveurs.", price: 2200, categoryName: 'jus-fruits', imageUrl: 'https://picsum.photos/seed/mixte-kimabu/600/400', inStock: true },
  { name: 'Jus de canne à sucre naturel', description: 'Jus de canne pressé à froid, naturellement sucré, sans additifs ni conservateurs.', price: 1200, categoryName: 'jus-canne', imageUrl: 'https://picsum.photos/seed/canne-nature/600/400', inStock: true },
  { name: 'Jus de canne citron-gingembre', description: 'Mélange tonifiant de jus de canne, citron frais et gingembre — boisson santé.', price: 1500, categoryName: 'jus-canne', imageUrl: 'https://picsum.photos/seed/canne-gingembre/600/400', inStock: true },
  { name: 'Charbon de palme Premium (25kg)', description: 'Charbon de haute qualité extrait des coques de palme, longue durée de combustion, peu de fumée.', price: 8500, categoryName: 'charbon', imageUrl: 'https://picsum.photos/seed/charbon-25kg/600/400', inStock: true },
  { name: 'Charbon de palme Économique (10kg)', description: 'Charbon de palme de qualité en format économique pour ménages et petites structures.', price: 3800, categoryName: 'charbon', imageUrl: 'https://picsum.photos/seed/charbon-10kg/600/400', inStock: true },
  { name: 'Presse-jus industriel KIMABU Pro', description: "Machine industrielle d'extraction de jus, capacité 500L/heure, fabrication locale.", price: 480000, categoryName: 'machines', imageUrl: 'https://picsum.photos/seed/presse-jus/600/400', inStock: true },
  { name: 'Moulin à grains multifonction', description: 'Moulin industriel pour céréales et légumineuses, fabrication locale, facile d\'entretien.', price: 320000, categoryName: 'machines', imageUrl: 'https://picsum.photos/seed/moulin-grains/600/400', inStock: true },
  { name: 'Foyer électrique K-Electric', description: "Foyer à induction électrique économique, efficacité 90%, pour ménages et PME.", price: 48000, categoryName: 'foyers', imageUrl: 'https://picsum.photos/seed/foyer-electric/600/400', inStock: true },
  { name: 'Foyer au charbon de palme K-Palm', description: "Foyer amélioré optimisé pour le charbon de palme KIMABU, moins de fumée, plus économique.", price: 22000, categoryName: 'foyers', imageUrl: 'https://picsum.photos/seed/foyer-palme/600/400', inStock: true },
];

const INITIAL_PUBLICATIONS = [
  { title: "KIMABU remporte le Prix National de l'Innovation Agro-Industrielle 2024", summary: "Lors de la cérémonie annuelle du Ministère de l'Agriculture du Burundi, KIMABU a été distinguée pour son excellence en transformation agro-industrielle.", content: "C'est avec une immense fierté que toute l'équipe KIMABU a accueilli cette distinction prestigieuse lors de la cérémonie annuelle du Prix National de l'Innovation Agro-Industrielle, organisée le 15 novembre 2024 à Bujumbura.\n\nCette reconnaissance récompense nos années d'investissement dans le développement de produits locaux de qualité, notamment notre gamme de jus de fruits naturels et notre charbon de palme éco-responsable.\n\nNotre Directeur Général, NDAYIKEZA Eric, a déclaré : \"Cette distinction appartient à tous les producteurs et agriculteurs burundais qui nous approvisionnent en matières premières de qualité. C'est la victoire du travail collectif.\"\n\nNous remercions tous nos clients, partenaires et collaborateurs pour leur confiance et leur soutien.", imageUrl: 'https://picsum.photos/seed/pub-prix/800/500', publishedAt: '2024-11-20T10:00:00.000Z', category: 'Actualités' },
  { title: 'Inauguration de notre nouvelle unité de production à Bujumbura', summary: "KIMABU ouvre une nouvelle unité de production ultramoderne à Bujumbura, augmentant sa capacité de transformation de 300%.", content: "Le 5 octobre 2024 restera une date mémorable dans l'histoire de KIMABU. C'est ce jour que nous avons officiellement inauguré notre nouvelle unité de production à Bujumbura, en présence de nombreuses personnalités du monde des affaires et des autorités provinciales.\n\nCette nouvelle installation de 2 500 m² représente un investissement majeur dans notre capacité de production. Elle nous permet désormais de tripler notre production de jus de fruits et de canne à sucre.\n\nLes nouvelles lignes comprennent :\n• Une chaîne automatisée d'extraction (2000L/heure)\n• Un système de pasteurisation moderne\n• Une chambre froide de grande capacité\n• Un laboratoire de contrôle qualité", imageUrl: 'https://picsum.photos/seed/pub-inauguration/800/500', publishedAt: '2024-10-10T10:00:00.000Z', category: 'Événements' },
  { title: 'Partenariat avec 50 coopératives agricoles du Burundi', summary: "KIMABU signe des accords de partenariat avec 50 coopératives agricoles pour sécuriser l'approvisionnement en matières premières locales.", content: "KIMABU franchit une étape stratégique majeure en signant des accords de partenariat avec 50 coopératives agricoles réparties dans 10 provinces du Burundi.\n\nCes partenariats garantissent un approvisionnement stable en fruits tropicaux, cannes à sucre et graines de palmier.\n\nLes termes incluent :\n• Prix équitables garantis aux producteurs\n• Formation aux bonnes pratiques agricoles\n• Fourniture d'intrants à tarifs préférentiels\n• Accès au microcrédit\n\nCes accords bénéficient à plus de 3 000 agriculteurs et leurs familles.", imageUrl: 'https://picsum.photos/seed/pub-partenariat/800/500', publishedAt: '2024-09-15T10:00:00.000Z', category: 'Partenariat' },
  { title: 'Formation de 200 femmes rurales en agro-transformation', summary: "Dans le cadre de son programme RSE, KIMABU a formé 200 femmes rurales aux techniques de transformation agro-alimentaire.", content: "Dans le cadre de son programme RSE \"KIMABU pour Tous\", la société a organisé des formations destinées aux femmes rurales des provinces de Gitega, Ngozi et Kayanza.\n\nPlus de 200 femmes ont bénéficié de formations pratiques sur :\n• Les techniques de conservation des fruits\n• La fabrication artisanale de jus et confitures\n• La gestion d'une micro-entreprise\n• Les normes d'hygiène alimentaire\n\nÀ l'issue des formations, KIMABU a fourni un kit de démarrage à chaque participante.", imageUrl: 'https://picsum.photos/seed/pub-formation/800/500', publishedAt: '2024-08-20T10:00:00.000Z', category: 'Social' },
  { title: 'KIMABU lance sa gamme de foyers éco-énergétiques', summary: "La nouvelle gamme K-Electric et K-Palm combine innovation technologique et respect de l'environnement.", content: "KIMABU est fier d'annoncer le lancement officiel de sa nouvelle gamme de foyers éco-énergétiques, développée avec des ingénieurs locaux et des experts en efficacité énergétique.\n\nLa gamme comprend deux modèles :\n\nK-Electric — Foyer à induction électrique\nAvec une efficacité de 90%, il consomme 60% d'énergie en moins comparé aux réchauds traditionnels.\n\nK-Palm — Foyer optimisé pour le charbon de palme\nMaximise l'efficacité de combustion tout en réduisant les émissions de fumée.\n\nCes produits sont fabriqués localement au Burundi.", imageUrl: 'https://picsum.photos/seed/pub-foyers/800/500', publishedAt: '2024-07-10T10:00:00.000Z', category: 'Produits' },
  { title: "KIMABU au Salon Africain de l'Innovation et de l'Agriculture 2024", summary: "KIMABU a participé avec succès au SAIA 2024 à Nairobi, Kenya, renforçant sa présence sur le marché régional.", content: "Du 12 au 15 juin 2024, KIMABU a représenté le Burundi au Salon Africain de l'Innovation et de l'Agriculture (SAIA) à Nairobi, Kenya.\n\nCette participation a permis à KIMABU de :\n• Présenter ses produits à plus de 5 000 visiteurs de 35 pays\n• Nouer des contacts avec des distributeurs au Kenya, Tanzanie, Rwanda et RDC\n• Signer des lettres d'intention pour des accords de distribution\n• Plaider pour le \"made in Burundi\"\n\nCette expérience renforce notre conviction que KIMABU a sa place sur le marché régional est-africain.", imageUrl: 'https://picsum.photos/seed/pub-salon/800/500', publishedAt: '2024-06-20T10:00:00.000Z', category: 'Événements' },
];

const MILESTONES = [
  { year: '2009', event: 'Création de KIMABU par NDAYIKEZA Eric', order: 1 },
  { year: '2012', event: 'Lancement de la première gamme de jus de fruits naturels', order: 2 },
  { year: '2015', event: 'Démarrage de la production de charbon de palme', order: 3 },
  { year: '2018', event: 'Fabrication des premières machines industrielles KIMABU', order: 4 },
  { year: '2020', event: 'Lancement de la gamme de foyers améliorés K-Electric & K-Palm', order: 5 },
  { year: '2022', event: 'Expansion vers les 10 provinces du Burundi', order: 6 },
  { year: '2024', event: "Inauguration de la nouvelle unité de production — Prix National de l'Innovation", order: 7 },
];

const TEAM_MEMBERS = [
  { name: 'NDAYIKEZA Eric', role: 'Directeur Général (DG)', bio: "Fondateur et Directeur Général de KIMABU. Visionnaire de la transformation agro-industrielle burundaise.", imageUrl: 'https://picsum.photos/seed/dg-kimabu/300/300', order: 1 },
  { name: 'Direction Technique', role: 'Directeur Technique', bio: 'Responsable de la production et de la qualité des produits KIMABU.', imageUrl: 'https://picsum.photos/seed/dt-kimabu/300/300', order: 2 },
  { name: 'Direction Commerciale', role: 'Directrice Commerciale', bio: 'En charge du développement commercial et des partenariats stratégiques.', imageUrl: 'https://picsum.photos/seed/dc-kimabu/300/300', order: 3 },
  { name: 'Direction Financière', role: 'Directeur Financier', bio: 'Garant de la santé financière et de la croissance durable de KIMABU.', imageUrl: 'https://picsum.photos/seed/df-kimabu/300/300', order: 4 },
];

async function seed() {
  try {
    await sequelize.authenticate();
    console.log('Connecté à la base de données.');

    // Attendre la synchronisation des modèles (déjà fait par le serveur, mais on s'assure)
    await sequelize.sync();

    // 1. Créer l'admin
    const adminEmail = 'admin@kimabu.bi';
    let admin = await User.findOne({ where: { email: adminEmail } });
    if (!admin) {
      const hashedPassword = await bcrypt.hash('Admin2024', 10);
      admin = await User.create({
        firstName: 'Eric',
        lastName: 'NDAYIKEZA',
        email: adminEmail,
        password: hashedPassword,
        role: 'Admin'
      });
      console.log('Utilisateur admin créé.');
    } else {
      console.log('Utilisateur admin existe déjà.');
    }

    // 2. Créer les catégories
    for (const catData of CATEGORIES) {
      const [category] = await Category.findOrCreate({
        where: { name: catData.name },
        defaults: catData
      });
    }
    console.log('Catégories créées/vérifiées.');

    // 3. Créer les produits
    for (const prod of INITIAL_PRODUCTS) {
      const category = await Category.findOne({ where: { name: prod.categoryName } });
      if (category) {
        await Product.findOrCreate({
          where: { name: prod.name },
          defaults: {
            description: prod.description,
            price: prod.price,
            imageUrl: prod.imageUrl,
            inStock: prod.inStock === undefined ? true : prod.inStock,
            categoryId: category.id
          }
        });
      }
    }
    console.log('Produits créés/vérifiés.');

    // 4. Créer les publications
    for (const pub of INITIAL_PUBLICATIONS) {
      await Publication.findOrCreate({
        where: { title: pub.title },
        defaults: {
          summary: pub.summary,
          content: pub.content,
          imageUrl: pub.imageUrl,
          publishedAt: pub.publishedAt,
          category: pub.category,
          authorId: admin.id
        }
      });
    }
    console.log('Publications créées/vérifiées.');

    // 5. Créer les jalons de l'histoire
    for (const m of MILESTONES) {
      await Milestone.findOrCreate({
        where: { year: m.year, event: m.event },
        defaults: m
      });
    }
    console.log('Jalons historiques créés/vérifiés.');

    // 6. Créer les membres de l'équipe
    for (const member of TEAM_MEMBERS) {
      await TeamMember.findOrCreate({
        where: { name: member.name, role: member.role },
        defaults: member
      });
    }
    console.log('Membres de l\'équipe créés/vérifiés.');

    console.log('Seeding terminé avec succès.');
    process.exit(0);
  } catch (error) {
    console.error('Erreur lors du seeding:', error);
    process.exit(1);
  }
}

seed();
