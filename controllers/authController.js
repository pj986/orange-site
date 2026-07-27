const db = require('../config/db');
const bcrypt = require('bcrypt');
const User = require('../models/UserModel');
const logger = require('../utils/logger');


exports.loginPage = (req, res) => {
  res.send(`
    <form method="POST">
      <input name="email">
      <input name="password" type="password">
      <input type="hidden" name="_csrf" value="${res.locals.csrfToken}">
      <button>Login</button>
    </form>
  `);
};

exports.login = (req, res) => {

  const { email, password } = req.body;

  db.query('SELECT * FROM admins WHERE email=?', [email], async (err, results) => {

    if (results.length === 0) return res.send("Erreur");

    const admin = results[0];

    const valid = await bcrypt.compare(password, admin.password);

    if (!valid) return res.send("Erreur");

    // 🔥 génération code 2FA
    const code = Math.floor(100000 + Math.random() * 900000);

    req.session.twoFactorCode = code;
    req.session.tmpUser = admin;

    console.log("CODE 2FA :", code); // pour test

    res.redirect('/auth/2fa');
  });
};
exports.twoFactorPage = (req, res) => {

  res.send(`
    <h1>Vérification 2FA</h1>

    <form method="POST">
      <input name="code" placeholder="Code reçu">
      <button>Valider</button>
    </form>
  `);
};
exports.verify2FA = (req, res) => {

  const userCode = req.body.code;

  if (userCode == req.session.twoFactorCode) {

    req.session.admin = req.session.tmpUser;

    // nettoyage
    req.session.twoFactorCode = null;
    req.session.tmpUser = null;

    return res.redirect('/admin');
  }

  res.send("Code incorrect");
};
exports.registerPage = (req, res) => {
  res.send(`
    <h1>Inscription</h1>
    <form method="POST">
      <input name="email" placeholder="Email">
      <input name="password" type="password">
      <button>S'inscrire</button>
    </form>
  `);
};

exports.register = async (req, res) => {

  const { email, password } = req.body;

  const hash = await bcrypt.hash(password, 10);

  User.create(email, hash, () => {
    res.redirect('/auth/login');
  });
};
exports.loginUser = (req, res) => {

  const { email, password } = req.body;

  User.findByEmail(email, async (err, results) => {

    if (results.length === 0) return res.send("Erreur");

    const user = results[0];

    const valid = await bcrypt.compare(password, user.password);

    if (!valid) return res.send("Erreur");

    req.session.user = user;

    res.redirect('/account');
  });

};