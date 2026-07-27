const db = require('../config/db');

exports.log = (userId, action) => {
  db.query(
    'INSERT INTO logs (user_id, action) VALUES (?, ?)',
    [userId, action],
    (err) => {
      if (err) console.error("Erreur log :", err);
    }
  );
};