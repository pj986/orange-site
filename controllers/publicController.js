const OfferModel = require('../models/OfferModel');
const db = require('../config/db');
const User = require('../models/UserModel');
const logger = require('../utils/logger');


exports.home = (req, res) => {
  res.send(`
    <header>Orange Clone</header>
    <div class="container">
      <h1>Nos offres</h1>
      <div id="offres"></div>
      <script src="/js/main.js"></script>
    </div>
  `);
};

exports.apiOffres = (req, res) => {
  OfferModel.getAll((err, results) => {
    res.json(results);
  });
};

exports.contact = (req, res) => {
  res.send(`
    <form method="POST">
      <input name="nom" placeholder="Nom">
      <input name="email" placeholder="Email">
      <textarea name="message"></textarea>
      <input type="hidden" name="_csrf" value="${res.locals.csrfToken}">
      <button>Envoyer</button>
    </form>
  `);
};

exports.saveMessage = (req, res) => {

  const { nom, email, message } = req.body;

  db.query(
    'INSERT INTO messages (nom,email,message) VALUES (?,?,?)',
    [nom, email, message],
    (err) => {

      // 🔴 gestion erreur
      if (err) {
        console.error(err);
        return res.send("Erreur serveur");
      }

      // ⚡ notification temps réel
      if (global.io) {
        global.io.emit('new_message', {
          nom,
          message
        });
      }

      // ✅ redirection seulement après succès
      res.redirect('/');
    }
  );

};

exports.logout = (req, res) => {

  if (req.session.user) {
    logger.log(req.session.user.id, 'LOGOUT');
  }

  req.session.destroy();
  res.redirect('/');
};
exports.account = (req, res) => {

  // 🔐 protection
  if (!req.session.user) {
    return res.redirect('/auth/login');
  }

  const user = req.session.user;

  User.getUserOffers(user.id, (err, offres) => {

    if (err) {
      return res.send("Erreur serveur");
    }

    res.send(`
<link rel="stylesheet" href="/css/dashboard.css">

<div class="dashboard">

  <aside class="sidebar">
    <h2>🟧 Mon compte</h2>
    <a href="/account">Dashboard</a>
    <a href="/account/edit">Profil</a>
    <a href="/logout">Déconnexion</a>
  </aside>

  <main class="main">

    <header class="header">
      <h1>Bienvenue ${user.email}</h1>
    </header>

    <section class="cards">
      <div class="card">
        <h3>📦 Offres</h3>
        <p>${offres.length}</p>
      </div>

      <div class="card">
        <h3>👤 Compte</h3>
        <p>Actif</p>
      </div>

      <div class="card">
        <h3>💳 Abonnement</h3>
        <p>Standard</p>
      </div>
    </section>

    <section class="offers">
      <h2>Mes offres</h2>

      ${
        offres.length === 0 
        ? "<p>Aucune offre</p>" 
        : offres.map(o => `
          <div class="offer-card">
            <h3>${o.titre}</h3>
            <p>${o.description}</p>
            <strong>${o.prix}€</strong>
          </div>
        `).join('')
      }

    </section>

  </main>

</div>
`);
  });

};
exports.updateAccount = (req, res) => {

  const user = req.session.user;

  db.query(
    'UPDATE users SET email=? WHERE id=?',
    [req.body.email, user.id],
    () => {

      // 🔥 LOG
      logger.log(user.id, 'MODIFICATION PROFIL');

      req.session.user.email = req.body.email;

      res.redirect('/account');
    }
  );
};
exports.buyOffer = (req, res) => {

  const userId = req.session.user.id;
  const offreId = req.params.id;

  db.query(
    'INSERT INTO user_offres (user_id, offre_id) VALUES (?, ?)',
    [userId, offreId],
    () => {

      // 🔥 LOG
      logger.log(userId, 'ACHAT offre ' + offreId);

      res.redirect('/account');
    }
  );
};