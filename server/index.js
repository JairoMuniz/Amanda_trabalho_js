const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');

const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_change_this';
const REFRESH_SECRET = process.env.REFRESH_SECRET || 'dev_refresh_change_this';
const ADMIN_KEY = process.env.ADMIN_KEY || 'dev_admin_key';

const DB_FILE = path.join(__dirname, 'db.sqlite');
const db = new sqlite3.Database(DB_FILE);

const app = express();
app.use(cors());
app.use(express.json());

// simple request logger to help debug network issues
app.use((req, res, next) => {
  try {
    const ip = req.ip || req.connection?.remoteAddress || 'unknown'
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} - ${ip}`)
  } catch (e) {}
  next()
})

// Register user
app.post('/register-user', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) return res.status(400).json({ error: 'Missing fields' });
  const hash = await bcrypt.hash(password, 10);
  const stmt = db.prepare('INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)');
  stmt.run(name, email, hash, function (err) {
    if (err) {
      // handle unique email constraint
      if (err.code === 'SQLITE_CONSTRAINT' || (err.message && err.message.includes('UNIQUE'))) {
        return res.status(409).json({ error: 'Email já cadastrado' });
      }
      return res.status(400).json({ error: err.message });
    }
    return res.json({ id: this.lastID, name, email });
  });
});

// Register company
app.post('/register-company', async (req, res) => {
  const { name, email, password, address } = req.body;
  if (!name || !email || !password) return res.status(400).json({ error: 'Missing fields' });
  const hash = await bcrypt.hash(password, 10);
  const stmt = db.prepare('INSERT INTO companies (name, email, password_hash, address) VALUES (?, ?, ?, ?)');
  stmt.run(name, email, hash, address || null, function (err) {
    if (err) {
      if (err.code === 'SQLITE_CONSTRAINT' || (err.message && err.message.includes('UNIQUE'))) {
        return res.status(409).json({ error: 'Email já cadastrado' });
      }
      return res.status(400).json({ error: err.message });
    }
    return res.json({ id: this.lastID, name, email, address });
  });
});

// Login user
app.post('/login-user', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Missing fields' });
  db.get('SELECT id, name, email, password_hash FROM users WHERE email = ?', [email], async (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(401).json({ error: 'Invalid credentials' });
    const match = await bcrypt.compare(password, row.password_hash);
    if (!match) return res.status(401).json({ error: 'Invalid credentials' });
    const token = jwt.sign({ sub: row.id, type: 'user' }, JWT_SECRET, { expiresIn: '15m' });
  const refresh = jwt.sign({ sub: row.id, type: 'user', nonce: crypto.randomBytes(8).toString('hex') }, REFRESH_SECRET, { expiresIn: '7d' });
    // store refresh (invalidate previous refresh tokens for this user to keep a single active session token)
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
    db.run('DELETE FROM refresh_tokens WHERE user_id = ?', [row.id], (derr) => {
      if (derr) console.error('error clearing old refresh tokens', derr.message);
      db.run('INSERT INTO refresh_tokens (token, user_id, type, expires_at) VALUES (?, ?, ?, ?)', [refresh, row.id, 'user', expiresAt], (err) => {
        if (err) console.error('refresh token store error', err.message);
      });
    });
    return res.json({ id: row.id, name: row.name, email: row.email, token, refresh });
  });
});

// Login company
app.post('/login-company', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Missing fields' });
  db.get('SELECT id, name, email, password_hash FROM companies WHERE email = ?', [email], async (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(401).json({ error: 'Invalid credentials' });
    const match = await bcrypt.compare(password, row.password_hash);
    if (!match) return res.status(401).json({ error: 'Invalid credentials' });
    const token = jwt.sign({ sub: row.id, type: 'company' }, JWT_SECRET, { expiresIn: '15m' });
  const refresh = jwt.sign({ sub: row.id, type: 'company', nonce: crypto.randomBytes(8).toString('hex') }, REFRESH_SECRET, { expiresIn: '30d' });
    const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
    db.run('DELETE FROM refresh_tokens WHERE user_id = ?', [row.id], (derr) => {
      if (derr) console.error('error clearing old refresh tokens', derr.message);
      db.run('INSERT INTO refresh_tokens (token, user_id, type, expires_at) VALUES (?, ?, ?, ?)', [refresh, row.id, 'company', expiresAt], (err) => {
        if (err) console.error('refresh token store error', err.message);
      });
    });
    return res.json({ id: row.id, name: row.name, email: row.email, token, refresh });
  });
});

// Exchange refresh token for new access token
app.post('/refresh-token', (req, res) => {
  const { refresh } = req.body;
  if (!refresh) return res.status(400).json({ error: 'Missing refresh token' });
  try {
    const payload = jwt.verify(refresh, REFRESH_SECRET);
    // verify stored
    db.get('SELECT token, user_id, type, expires_at FROM refresh_tokens WHERE token = ?', [refresh], (err, row) => {
      const ip = req.ip || null
      const ua = req.headers['user-agent'] || null
      if (err) return res.status(500).json({ error: err.message });
      if (!row) {
        // Possible reuse attack: token signature valid but not in DB. Revoke all tokens for this user (payload.sub)
        try {
          const userId = payload.sub
          db.run('DELETE FROM refresh_tokens WHERE user_id = ?', [userId], function (derr) {
            if (derr) console.error('error revoking tokens', derr.message)
            // insert audit
            db.run('INSERT INTO refresh_token_audit (token, user_id, ip, user_agent, result) VALUES (?, ?, ?, ?, ?)', [refresh, userId, ip, ua, 'replay_detected'], () => {
              // also create an alert so admins can see the event
              const msg = `Refresh token reuse detected for user_id=${userId}`
              const meta = JSON.stringify({ ip, user_agent: ua, token: refresh })
              db.run('INSERT INTO alerts (type, message, metadata) VALUES (?, ?, ?)', ['security', msg, meta], () => {})
            })
            return res.status(401).json({ error: 'Refresh token reuse detected. All sessions revoked.' })
          })
        } catch (e) {
          return res.status(401).json({ error: 'Invalid refresh token' });
        }
        return
      }
      const now = new Date();
      if (new Date(row.expires_at) < now) {
        db.run('INSERT INTO refresh_token_audit (token, user_id, ip, user_agent, result) VALUES (?, ?, ?, ?, ?)', [refresh, row.user_id, ip, ua, 'expired'], () => {})
        return res.status(401).json({ error: 'Refresh token expired' });
      }
      // record normal use
      db.run('INSERT INTO refresh_token_audit (token, user_id, ip, user_agent, result) VALUES (?, ?, ?, ?, ?)', [refresh, row.user_id, ip, ua, 'ok'], () => {})
      // rotate refresh token atomically: delete the token row and check changes
      const newAccess = jwt.sign({ sub: row.user_id, type: row.type }, JWT_SECRET, { expiresIn: '15m' });
  const newRefresh = jwt.sign({ sub: row.user_id, type: row.type, nonce: crypto.randomBytes(8).toString('hex') }, REFRESH_SECRET, { expiresIn: '30d' });
      const newExpiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
      db.run('DELETE FROM refresh_tokens WHERE token = ?', [refresh], function (delErr) {
        if (delErr) return res.status(500).json({ error: delErr.message });
        if (this.changes === 0) {
          // token was already deleted -> possible replay
          db.run('INSERT INTO refresh_token_audit (token, user_id, ip, user_agent, result) VALUES (?, ?, ?, ?, ?)', [refresh, row.user_id, ip, ua, 'replay_detected'], () => {
            // create alert for admin
            const msg = `Refresh token reuse detected for user_id=${row.user_id}`
            const meta = JSON.stringify({ ip, user_agent: ua, token: refresh })
            db.run('INSERT INTO alerts (type, message, metadata) VALUES (?, ?, ?)', ['security', msg, meta], () => {})
          })
          // revoke all tokens for this user
          db.run('DELETE FROM refresh_tokens WHERE user_id = ?', [row.user_id], () => {})
          return res.status(401).json({ error: 'Refresh token reuse detected. All sessions revoked.' })
        }
        // insert new refresh as single active token
        db.run('DELETE FROM refresh_tokens WHERE user_id = ?', [row.user_id], (dErr) => {
          if (dErr) return res.status(500).json({ error: dErr.message });
          db.run('INSERT INTO refresh_tokens (token, user_id, type, expires_at) VALUES (?, ?, ?, ?)', [newRefresh, row.user_id, row.type, newExpiresAt], function (iErr) {
            if (iErr) return res.status(500).json({ error: iErr.message });
            return res.json({ token: newAccess, refresh: newRefresh });
          });
        });
      });
    });
  } catch (err) {
    return res.status(401).json({ error: 'Invalid refresh token' });
  }
});

// Logout (revoke refresh token)
app.post('/logout', (req, res) => {
  const { refresh } = req.body;
  if (!refresh) return res.status(400).json({ error: 'Missing refresh token' });
  db.run('DELETE FROM refresh_tokens WHERE token = ?', [refresh], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    return res.json({ success: true });
  });
});

// Create promotion (company only)
// middleware simples para verificar JWT
function authMiddleware(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ error: 'Missing Authorization header' });
  const parts = auth.split(' ');
  if (parts.length !== 2 || parts[0] !== 'Bearer') return res.status(401).json({ error: 'Invalid Authorization header' });
  const token = parts[1];
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = payload;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid token' });
  }
}

app.post('/promotions', authMiddleware, (req, res) => {
  const { title, description, image_url, price, valid_until } = req.body;
  const user = req.user;
  if (!user || user.type !== 'company') return res.status(403).json({ error: 'Only companies can create promotions' });
  const company_id = user.sub;
  if (!company_id || !title) return res.status(400).json({ error: 'Missing fields' });
  const stmt = db.prepare('INSERT INTO promotions (company_id, title, description, image_url, price, valid_until) VALUES (?, ?, ?, ?, ?, ?)');
  stmt.run(company_id, title, description || null, image_url || null, price || null, valid_until || null, function (err) {
    if (err) return res.status(400).json({ error: err.message });
    return res.json({ id: this.lastID, company_id, title });
  });
});

// List promotions
app.get('/promotions', (req, res) => {
  db.all('SELECT p.*, c.name as company_name FROM promotions p LEFT JOIN companies c ON p.company_id = c.id ORDER BY p.created_at DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    return res.json(rows);
  });
});

// Admin endpoints for alerts (simple API key protection)
function adminAuth(req, res, next) {
  const key = req.headers['x-admin-key'] || '';
  if (!key || key !== ADMIN_KEY) return res.status(403).json({ error: 'Forbidden' });
  next();
}

app.get('/admin/alerts', adminAuth, (req, res) => {
  db.all('SELECT * FROM alerts ORDER BY created_at DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    return res.json(rows);
  });
});

app.post('/admin/alerts', adminAuth, (req, res) => {
  const { type, message, metadata } = req.body;
  if (!type || !message) return res.status(400).json({ error: 'Missing fields' });
  db.run('INSERT INTO alerts (type, message, metadata) VALUES (?, ?, ?)', [type, message, metadata ? JSON.stringify(metadata) : null], function (err) {
    if (err) return res.status(400).json({ error: err.message });
    return res.json({ id: this.lastID, type, message });
  });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
