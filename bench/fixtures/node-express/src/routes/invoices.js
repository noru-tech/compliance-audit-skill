'use strict';

const { Router } = require('express');
const db = require('../db');

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const { rows } = await db.query(
      'SELECT id, number, total_cents, status FROM invoices WHERE org_id = $1 ORDER BY issued_at DESC LIMIT 100',
      [req.user.org],
    );
    return res.json({ invoices: rows });
  } catch (err) {
    return next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const { number, total_cents: totalCents } = req.body;
    if (typeof number !== 'string' || !Number.isInteger(totalCents) || totalCents < 0) {
      return res.status(400).json({ error: 'invalid_invoice' });
    }
    const { rows } = await db.query(
      'INSERT INTO invoices (org_id, number, total_cents, status) VALUES ($1, $2, $3, $4) RETURNING id',
      [req.user.org, number, totalCents, 'draft'],
    );
    return res.status(201).json({ id: rows[0].id });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
