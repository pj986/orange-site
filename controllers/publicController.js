const OfferModel = require('../models/OfferModel');
const db = require('../config/db');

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
    [nom, email, message]
  );

  res.redirect('/');
};
global.io.emit('new_message', {
  nom,
  message
});