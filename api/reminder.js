// Vercel Cron hits this route once a day. It checks how many days remain
// until the next birthday and, if today matches one of REMINDER_DAYS,
// sends Kris a nudge email via SendGrid. On any other day it's a no-op.

const CONFIG = require('../config.js');

const TEASERS = [
  'the grove is holding out on you',
  'a new photo is about to bloom',
  'the grove has been unusually quiet, which usually means something',
  'someone has been rehearsing new nonsense to say about you',
];

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function daysUntilNextBirthday(startDateStr, today) {
  const [y, m, d] = startDateStr.split('-').map(Number);
  let next = new Date(today.getFullYear(), m - 1, d);
  if (next < stripTime(today)) {
    next = new Date(today.getFullYear() + 1, m - 1, d);
  }
  const msPerDay = 24 * 60 * 60 * 1000;
  return Math.round((stripTime(next) - stripTime(today)) / msPerDay);
}

function stripTime(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

async function sendEmail({ to, from, subject, text }) {
  const res = await fetch('https://api.sendgrid.com/v3/mail/send', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.SENDGRID_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      personalizations: [{ to: [{ email: to }] }],
      from: { email: from },
      subject,
      content: [{ type: 'text/plain', value: text }],
    }),
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`SendGrid ${res.status}: ${body}`);
  }
}

module.exports = async (req, res) => {
  // Only Vercel's own cron invocation (or someone with the secret) can trigger this.
  const auth = req.headers['authorization'];
  if (process.env.CRON_SECRET && auth !== `Bearer ${process.env.CRON_SECRET}`) {
    res.status(401).json({ error: 'Unauthorized' });
    return;
  }

  const required = ['SENDGRID_API_KEY', 'FROM_EMAIL', 'TO_EMAIL', 'SITE_URL'];
  const missing = required.filter((key) => !process.env[key]);
  if (missing.length) {
    res.status(500).json({ error: `Missing env vars: ${missing.join(', ')}` });
    return;
  }

  const reminderDays = (process.env.REMINDER_DAYS || '7,3,1,0')
    .split(',')
    .map((n) => Number(n.trim()));

  const today = new Date();
  const daysLeft = daysUntilNextBirthday(CONFIG.FIRST_BIRTHDAY, today);

  if (!reminderDays.includes(daysLeft)) {
    res.status(200).json({ sent: false, daysLeft });
    return;
  }

  const teaser = pick(TEASERS);
  const isToday = daysLeft === 0;

  const subject = isToday
    ? `🌿 It's your day, a new photo is waiting in the grove`
    : `🌿 ${daysLeft} day${daysLeft === 1 ? '' : 's'} until your next photo blooms`;

  const text = isToday
    ? `Happy birthday, ${CONFIG.NICKNAME}.\n\nA new photo just bloomed in the grove. Go see what it says: ${process.env.SITE_URL}\n\n(${teaser})\n\n${CONFIG.FROM}`
    : `${daysLeft} day${daysLeft === 1 ? '' : 's'} until your next photo blooms, ${CONFIG.NICKNAME}.\n\nGo check the grove: ${process.env.SITE_URL}\n\n(${teaser})\n\n${CONFIG.FROM}`;

  try {
    await sendEmail({
      to: process.env.TO_EMAIL,
      from: process.env.FROM_EMAIL,
      subject,
      text,
    });
    res.status(200).json({ sent: true, daysLeft });
  } catch (err) {
    res.status(500).json({ error: String(err) });
  }
};
