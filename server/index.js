// Simple Mailjet relay server. Do NOT expose your keys in the client.
const express = require('express');
// node-fetch v3 is ESM; use a CJS-compatible dynamic import wrapper
const fetch = (...args) => import('node-fetch').then(({ default: fetch }) => fetch(...args));
const cors = require('cors');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.post('/api/send', async (req, res) => {
  const { email, subject, message } = req.body || {};
  if (!email) return res.status(400).json({ error: 'email required' });

  const apiKey = process.env.MAILJET_API_KEY;
  const secret = process.env.MAILJET_SECRET;
  const fromEmail = process.env.MAILJET_FROM_EMAIL || 'alaachuikhaa@gmail.com';
  const fromName = process.env.MAILJET_FROM_NAME || '-J';
  const useDefaultSender = process.env.MAILJET_USE_DEFAULT_SENDER === '1';

  if (!apiKey || !secret) {
    // In dev, allow success without keys
    return res.json({ ok: true, simulated: true });
  }

  const payload = {
    FromEmail: fromEmail,
    FromName: fromName,
    Subject: subject || 'Your Case 2 Begins',
    'Text-part': message || 'Your link to begin Case 2.',
    Recipients: [{ Email: email }],
    ...(useDefaultSender ? { Sender: true } : {})
  };

  const auth = Buffer.from(`${apiKey}:${secret}`).toString('base64');

  try {
    const r = await fetch('https://api.mailjet.com/v3/send', {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${auth}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });
    const text = await r.text();
    console.log('Mailjet status', r.status, text);
    if (!r.ok) {
      return res.status(502).json({ error: 'mailjet_failed', detail: text });
    }
    return res.json({ ok: true, detail: text });
  } catch (e) {
    return res.status(500).json({ error: 'server_error', detail: String(e) });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});


