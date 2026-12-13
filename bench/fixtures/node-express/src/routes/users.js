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

module.exports = router;
