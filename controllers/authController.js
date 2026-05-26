const db = require('../config/db');
const bcrypt = require('bcrypt');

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
    if (results.length === 0) return res.redirect('/auth/login');

    const admin = results[0];

    const valid = await bcrypt.compare(password, admin.password);

    if (!valid) return res.redirect('/auth/login');

    req.session.admin = admin;
    res.redirect('/admin');
  });
};