'use strict';

const express = require('express');
const { requireAuth } = require('./middleware/auth');
const health = require('./routes/health');
const users = require('./routes/users');
const invoices = require('./routes/invoices');
const adminReports = require('./routes/admin-reports');

function createApp() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '100kb' }));

  app.use('/health', health);
  app.use('/api/users', requireAuth, users);
  app.use('/api/invoices', requireAuth, invoices);
  app.use('/api/admin/reports', adminReports);

  app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ error: 'internal_error' });
  });

  return app;
}

module.exports = { createApp };
