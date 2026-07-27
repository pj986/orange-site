const db = require('../config/db');

exports.dashboard = (req, res) => {

  db.query('SELECT * FROM messages', (err, messages) => {

    res.send(`
      <h1>Dashboard</h1>
      ${messages.map(m => `
        <div>
          <b>${m.nom}</b> - ${m.message}
        </div>
      `).join('')}
    `);

  });
};
const Offer = require('../models/OfferModel');

// PAGE
exports.offersPage = (req, res) => {
  res.send(`
  <link rel="stylesheet" href="/css/admin.css">

  <h1>Gestion des offres</h1>

  <input id="search" placeholder="Rechercher...">

  <form method="POST" enctype="multipart/form-data">
    <input name="titre" placeholder="Titre">
    <input name="description" placeholder="Description">
    <input name="prix" placeholder="Prix">
    <input name="categorie" placeholder="Catégorie">
    <input type="file" name="image">
    <input type="hidden" name="_csrf" value="${res.locals.csrfToken}">
    <button>Ajouter</button>
  </form>

  <div id="table"></div>

  <button id="prev">Précédent</button>
  <button id="next">Suivant</button>

  <script src="/js/admin.js"></script>
  `);
};

// API avec pagination + recherche
exports.getOffersAPI = (req, res) => {

  const page = parseInt(req.query.page) || 1;
  const limit = 5;
  const offset = (page - 1) * limit;
  const search = req.query.search || '';

  Offer.search(search, limit, offset, (err, results) => {
    res.json(results);
  });
};

// CREATE
exports.createOffer = (req, res) => {

  const data = {
    ...req.body,
    image: req.file ? req.file.filename : null
  };

  Offer.create(data, () => {
    res.redirect('/admin/offres');
  });
};

// DELETE
exports.deleteOffer = (req, res) => {
  Offer.delete(req.params.id, () => {
    res.redirect('/admin/offres');
  });
};

// UPDATE
exports.updateOffer = (req, res) => {

  const data = {
    ...req.body,
    image: req.file ? req.file.filename : null
  };

  Offer.update(req.params.id, data, () => {
    res.redirect('/admin/offres');
  });
};
// EDIT PAGE
exports.editOfferPage = (req, res) => {

  Offer.getById(req.params.id, (err, result) => {
    if (!result || result.length === 0) {
      return res.send("<h1>Aucune offre trouvée</h1>");
    }

    const o = result[0];

    res.send(`
      <h1>Modifier offre</h1>

      <form method="POST" enctype="multipart/form-data">
        <input name="titre" value="${o.titre}">
        <input name="description" value="${o.description}">
        <input name="prix" value="${o.prix}">
        <input name="categorie" value="${o.categorie}">
        
        <input type="file" name="image">

        <input type="hidden" name="_csrf" value="${res.locals.csrfToken}">
        <button>Modifier</button>
      </form>
    `);

  });

};
exports.logsPage = (req, res) => {

  db.query(`
    SELECT logs.*, users.email 
    FROM logs
    JOIN users ON logs.user_id = users.id
    ORDER BY logs.created_at DESC
  `, (err, results) => {

    res.send(`
      <h1>Logs utilisateurs</h1>

      ${results.map(log => `
        <div>
          <b>${log.email}</b> - ${log.action}
          <br>
          <small>${log.created_at}</small>
        </div>
      `).join('')}
    `);

  });

};