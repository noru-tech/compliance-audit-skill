'use strict';

const { createApp } = require('./app');

const port = Number(process.env.PORT || 8080);

createApp().listen(port, () => {
  console.log(`ledgerly-api listening on ${port}`);
});
