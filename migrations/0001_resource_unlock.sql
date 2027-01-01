-- People who have confirmed their address by opening an unlock link.
CREATE TABLE subscribers (
  email TEXT PRIMARY KEY,
  confirmed_at INTEGER NOT NULL,
  marketing_opt_in_at INTEGER
);
-- Emailed links and signed-in devices. Only a hash of each secret is stored.
CREATE TABLE unlocks (
  hash TEXT PRIMARY KEY,
  kind TEXT NOT NULL CHECK (kind IN ('link', 'device')),
  email TEXT NOT NULL,
  marketing INTEGER NOT NULL DEFAULT 0,
  expires_at INTEGER NOT NULL
);
CREATE INDEX unlocks_expiry ON unlocks (expires_at);
-- Recent requests, used to limit repeats. Keys are hashed.
CREATE TABLE attempts (key TEXT NOT NULL, at INTEGER NOT NULL);
CREATE INDEX attempts_key ON attempts (key, at);
