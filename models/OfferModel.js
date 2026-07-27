const db = require('../config/db');

// GET ALL (si utilisé ailleurs)
exports.getAll = (callback) => {
  db.query('SELECT * FROM offres', callback);
};

// SEARCH + PAGINATION
exports.search = (search, limit, offset, callback) => {
  db.query(
    `SELECT * FROM offres 
     WHERE titre LIKE ? 
     LIMIT ? OFFSET ?`,
    [`%${search}%`, limit, offset],
    callback
  );
};

// CREATE
exports.create = (data, callback) => {
  db.query(
    'INSERT INTO offres (titre, description, prix, categorie, image) VALUES (?, ?, ?, ?, ?)',
    [data.titre, data.description, data.prix, data.categorie, data.image],
    callback
  );
};

// GET BY ID (⚠️ IMPORTANT pour edit)
exports.getById = (id, callback) => {
  db.query('SELECT * FROM offres WHERE id=?', [id], callback);
};

// UPDATE
exports.update = (id, data, callback) => {
  db.query(
    'UPDATE offres SET titre=?, description=?, prix=?, categorie=?, image=? WHERE id=?',
    [data.titre, data.description, data.prix, data.categorie, data.image, id],
    callback
  );
};

// DELETE
exports.delete = (id, callback) => {
  db.query('DELETE FROM offres WHERE id=?', [id], callback);
};