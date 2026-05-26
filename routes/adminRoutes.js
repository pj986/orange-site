
router.get('/api/stats', (req, res) => {

  db.query('SELECT COUNT(*) AS offres FROM offres', (err, o) => {
    db.query('SELECT COUNT(*) AS messages FROM messages', (err, m) => {

      res.json({
        offres: o[0].offres,
        messages: m[0].messages,
        clients: 50 // fictif ou autre table
      });

    });
  });

});
router.get('/api/messages', (req, res) => {

  const page = req.query.page || 1;
  const limit = 5;
  const offset = (page - 1) * limit;

  db.query(
    'SELECT * FROM messages LIMIT ? OFFSET ?',
    [limit, offset],
    (err, results) => res.json(results)
  );

});
router.get('/api/unread-count', (req, res) => {

  db.query(
    'SELECT COUNT(*) AS total FROM messages WHERE is_read = 0',
    (err, result) => {
      res.json({ count: result[0].total });
    }
  );

});