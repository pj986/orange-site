const db = require('../config/db');

exports.create = (email, password, callback) => {
  db.query(
    'INSERT INTO users (email, password) VALUES (?, ?)',
    [email, password],
    callback
  );
};

exports.findByEmail = (email, callback) => {
  db.query(
    'SELECT * FROM users WHERE email=?',
    [email],
    callback
  );
};
exports.getUserOffers = (userId, callback) => {
  db.query(`
    SELECT o.* 
    FROM user_offres uo
    JOIN offres o ON uo.offre_id = o.id
    WHERE uo.user_id = ?
  `, [userId], callback);
};