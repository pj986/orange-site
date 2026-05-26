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