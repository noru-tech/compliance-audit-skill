'use strict';

const { Router } = require('express');
const db = require('../db');

const router = Router();

router.get('/revenue', async (req, res, next) => {
  try {
    const { rows } = await db.query(
      'SELECT org_id, date_trunc($1, issued_at) AS period, sum(total_cents) AS total_cents FROM invoices GROUP BY 1, 2 ORDER BY 2 DESC',
      ['month'],
    );
    return res.json({ revenue: rows });
  } catch (err) {
    return next(err);
  }
});

router.get('/customers', async (req, res, next) => {
  try {
    const { rows } = await db.query('SELECT id, email, name, org_id, created_at FROM users ORDER BY created_at DESC');
    return res.json({ customers: rows });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
