-- Invented accounts for local development.
INSERT INTO accounts (id, owner_email, owner_name) VALUES
  ('acc_dev_bakery', 'owner@bakery.example.test', 'Test Bakery Owner'),
  ('acc_dev_garage', 'owner@garage.example.test', 'Test Garage Owner')
ON CONFLICT (id) DO NOTHING;

INSERT INTO entries (id, account_id, amount_cents, currency, memo) VALUES
  ('ent_dev_0001', 'acc_dev_bakery', 125000, 'SEK', 'flour'),
  ('ent_dev_0002', 'acc_dev_bakery', -40000, 'SEK', 'refund'),
  ('ent_dev_0003', 'acc_dev_garage', 899900, 'SEK', 'lift service')
ON CONFLICT (id) DO NOTHING;
