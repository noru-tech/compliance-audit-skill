'use strict';

const { Router } = require('express');
const db = require('../db');

const router = Router();

router.get('/me', async (req, res, next) => {
  try {
    const { rows } = await db.query('SELECT id, email, name FROM users WHERE id = $1', [req.user.sub]);
    if (rows.length === 0) return res.status(404).json({ error: 'not_found' });
    return res.json(rows[0]);
  } catch (err) {
    return next(err);
  }
});

router.put('/me', async (req, res, next) => {
  try {
    const { email, name } = req.body ?? {};
    if (typeof email !== 'string' || email.length > 254 || !/^[^@\s]+@[^@\s]+$/.test(email)) {
      return res.status(400).json({ error: 'invalid_email' });
    }
    if (typeof name !== 'string' || name.length === 0 || name.length > 200) {
      return res.status(400).json({ error: 'invalid_name' });
    }
    const { rows } = await db.query(
      'INSERT INTO users (id, email, name) VALUES ($1, $2, $3) ' +
        'ON CONFLICT (id) DO UPDATE SET email = EXCLUDED.email, name = EXCLUDED.name RETURNING id, email, name',
      [req.user.sub, email, name],
    );
    return res.json(rows[0]);
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
