// ─────────────────────────────────────────────────────────────
// Kris's Grove, photo-card memory site.
// Reads personalization from config.js. Everything below is
// the engine; you shouldn't need to touch it to customize.
// ─────────────────────────────────────────────────────────────

// ---------- date / ring math ----------

function parseDate(str) {
  const [y, m, d] = str.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function ringsElapsed(startDate, today) {
  let count = today.getFullYear() - startDate.getFullYear();
  const anniversaryThisYear = new Date(today.getFullYear(), startDate.getMonth(), startDate.getDate());
  if (today < anniversaryThisYear) count -= 1;
  return Math.max(count, 0);
}

const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'];

function formatBirthdate(startDate) {
  return `${MONTH_NAMES[startDate.getMonth()]} ${startDate.getDate()}`;
}

function calculateAge(birthYear, birthMonth, birthDay, today) {
  let age = today.getFullYear() - birthYear;
  const hadBirthdayThisYear =
    today.getMonth() > birthMonth ||
    (today.getMonth() === birthMonth && today.getDate() >= birthDay);
  if (!hadBirthdayThisYear) age -= 1;
  return age;
}

// ---------- message generation (deterministic: same year, same words, forever) ----------

// Last-resort fallback lines, only used if every personal field in
// config.js (VOICE, INTERESTS, INSIDE_JOKES, YEARLY_THEMES) is empty.
// With those filled in, a real photo should never need to reach this.
const EARTHY_LINES = [
  "you've got that quiet, sun-warmed, barefoot-in-the-grass kind of glow this year",
  "you're still out here collecting plants you'll forget to water and it's genuinely so you",
  "there's a version of you that's basically a field after rain at this point, calm on the surface and a little wild underneath",
  "you make chaos look like it grew there naturally, like moss on a rock",
];

const GLAM_LINES = [
  "and somehow you still pull off main-character-energy like it's a birthright",
  "ponytail flipped, playlist on shuffle, main character behavior as usual",
  "you turned 'thank u, next' into a personal philosophy and honestly it's working for you",
  "cloud-nine energy, sparkle included, no notes",
  "you walked in with the kind of confidence that should require a soundtrack",
];

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// A small, stable hash. Same input string always produces the same
// number, on any device, forever, unlike Math.random(). This is what
// lets a photo's note be "random-looking" in its combination of
// details, while still never changing on a second visit.
function hashSeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function seededPick(arr, seed) {
  if (!arr || !arr.length) return null;
  return arr[hashSeed(seed) % arr.length];
}

function capitalize(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function endsWithPunct(s) {
  return /[.!?]$/.test(s.trim());
}

// Ensures a fragment ends with terminal punctuation without doubling
// up if it already has its own (a joke phrased as a question, etc).
function terminate(s) {
  const t = s.trim();
  return endsWithPunct(t) ? t : t + '.';
}

// Every photo's note is a pure function of its year number and
// config.js, nothing else. Call this twice for the same year and
// you get the exact same string back, on any device, with or
// without anything saved in the browser. It draws on two or three
// real, specific fields at once (VOICE, INTERESTS, INSIDE_JOKES,
// YEARLY_THEMES) rather than just one, so it reads like a written
// note instead of a single fact dropped into a template.
function generateMessage(n, config, memory) {
  const NICKNAME = config.NICKNAME;
  const voice = config.VOICE || {};
  const term = seededPick(voice.TERMS_OF_ENDEARMENT, 'term-' + n) || NICKNAME;
  const loveThing = seededPick(voice.THINGS_I_LOVE_ABOUT_HIM, 'love-' + n);
  const remember = seededPick(voice.THINGS_I_WANT_HIM_TO_REMEMBER, 'remember-' + n);
  const theme = seededPick(config.YEARLY_THEMES, 'theme-' + n);
  const interest = seededPick(config.INTERESTS, 'interest-' + n);
  const joke = seededPick(config.INSIDE_JOKES, 'joke-' + n);

  const compositions = [];

  if (memory) {
    compositions.push(() =>
      `${capitalize(terminate(memory))} That's what year ${n} looked like for us, ${term}.` +
      (remember ? ` ${capitalize(remember)}.` : ''));
  }

  if (loveThing && interest) {
    compositions.push(() =>
      `This year you were deep in ${interest}, and somehow I fell even more for ${loveThing}.` +
      (theme ? ` Here's to ${theme}, ${term}.` : ` Happy birthday, ${term}.`));
  }

  if (joke && remember) {
    compositions.push(() => {
      const jokeSentence = `Okay but ${terminate(joke)}`;
      return `${jokeSentence} That's the kind of year it's been. ${capitalize(remember)}, ${term}.`;
    });
  }

  if (loveThing && theme && remember) {
    compositions.push(() =>
      `${capitalize(terminate(loveThing))} That's what I keep coming back to this year. ` +
      `${capitalize(terminate(theme))} ${capitalize(remember)}, ${term}.`);
  }

  if (interest && theme) {
    compositions.push(() =>
      `${capitalize(terminate(interest))} That's been the whole vibe this year, honestly. ` +
      `Here's to ${theme}, ${term}.`);
  }

  // Only reached if none of the personal fields above had anything to
  // draw on, so this should be essentially unused once config.js is filled in.
  if (compositions.length === 0) {
    compositions.push(() => {
      const earthy = seededPick(EARTHY_LINES, 'earthy-' + n);
      const glam = seededPick(GLAM_LINES, 'glam-' + n);
      return `Year ${n}, ${term}. ${capitalize(earthy)}, ${glam}.`;
    });
  }

  const composeIndex = hashSeed('composition-' + n) % compositions.length;
  return compositions[composeIndex]();
}

// ---------- grove photo board building ----------

const WALL_ICONS = ['🌿', '✨', '🌸', '🌙', '🍄', '💫', '🌾', '🎧'];
const WALL_COLOR_PAIRS = [
  ['#e8dcc4', '#c9a15a'],
  ['#efe6d3', '#b3729a'],
  ['#dfe6d0', '#5c6b47'],
  ['#f3e3ea', '#a85c3e'],
];

function buildWall(container, ringCount, photos) {
  container.innerHTML = '';
  const n = Math.max(ringCount, 1);
  photos = photos || {};

  for (let i = 1; i <= n; i++) {
    const rot = ((i * 47) % 17) - 8;
    const [c1, c2] = WALL_COLOR_PAIRS[(i - 1) % WALL_COLOR_PAIRS.length];
    const icon = WALL_ICONS[(i * 3) % WALL_ICONS.length];
    const photoPath = photos[i];

    const card = document.createElement('div');
    card.className = 'polaroid' + (i === n ? ' latest' : '');
    card.style.setProperty('--rot', rot + 'deg');
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `Birthday ${i} photo`);
    card.dataset.ring = i;

    // If a real photo is set for this year, show it. If the file is
    // missing or the path is wrong, onerror quietly removes the
    // broken image and the gradient placeholder underneath still
    // shows through, so a typo never shows a broken-image icon.
    const photoAreaContent = photoPath
      ? `<img class="photo-img" src="${photoPath}" alt="Photo from year ${i}" loading="lazy" onerror="this.remove()">`
      : `<span class="photo-icon">${icon}</span>`;

    card.innerHTML = `
      <div class="photo-area" style="background: linear-gradient(135deg, ${c1}, ${c2})">
        ${photoAreaContent}
      </div>
      <div class="caption">Year ${i}</div>
    `;
    container.appendChild(card);
  }

  return container;
}

// ---------- confetti ----------

function burstConfetti() {
  const colors = ['#a85c3e', '#b3729a', '#5c6b47', '#cba135', '#97a37c'];
  for (let i = 0; i < 40; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = Math.random() * 100 + 'vw';
    piece.style.width = piece.style.height = (4 + Math.random() * 6) + 'px';
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    document.body.appendChild(piece);
    const duration = 1800 + Math.random() * 1200;
    piece.animate([
      { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
      { transform: `translateY(100vh) rotate(${360 + Math.random() * 360}deg)`, opacity: 0.9 }
    ], { duration, easing: 'ease-in' });
    setTimeout(() => piece.remove(), duration);
  }
}

// ---------- ambient field (sparkle dots + a few drifting leaves) ----------

function paintSparkles(container) {
  const n = 18;
  for (let i = 0; i < n; i++) {
    const s = document.createElement('div');
    const size = 2 + Math.random() * 3;
    s.style.position = 'absolute';
    s.style.left = Math.random() * 100 + '%';
    s.style.top = Math.random() * 100 + '%';
    s.style.width = size + 'px';
    s.style.height = size + 'px';
    s.style.borderRadius = '50%';
    s.style.background = Math.random() > 0.5 ? '#cba135' : '#b3729a';
    s.style.opacity = 0.25 + Math.random() * 0.35;
    container.appendChild(s);
  }

  // a handful of small leaf glyphs drifting in the background for grove atmosphere
  const leafCount = 7;
  for (let i = 0; i < leafCount; i++) {
    const leaf = document.createElement('div');
    leaf.textContent = '🌿';
    leaf.style.position = 'absolute';
    leaf.style.left = Math.random() * 100 + '%';
    leaf.style.top = Math.random() * 100 + '%';
    leaf.style.fontSize = (10 + Math.random() * 8) + 'px';
    leaf.style.opacity = 0.12 + Math.random() * 0.15;
    leaf.style.transform = `rotate(${Math.random() * 360}deg)`;
    container.appendChild(leaf);
  }
}

// ---------- app ----------

function init() {
  const { NICKNAME, FROM, FIRST_BIRTHDAY, BIRTH_YEAR, MEMORIES, SITE_PURPOSE, PHOTOS } = CONFIG;

  document.title = `${NICKNAME}'s Grove`;
  document.getElementById('kris-name').textContent = NICKNAME;
  document.getElementById('from-name').textContent = FROM;
  document.getElementById('subhead').textContent =
    SITE_PURPOSE || `A little grove that gets one new photo every year. Tap a photo to read what it remembers.`;

  const start = parseDate(FIRST_BIRTHDAY);
  const today = new Date();
  const n = Math.max(ringsElapsed(start, today), 1);

  const age = calculateAge(BIRTH_YEAR, start.getMonth(), start.getDate(), today);
  document.getElementById('birthdate-line').textContent =
    `${formatBirthdate(start)}, turning ${age} this year`;

  document.getElementById('ring-count').textContent =
    `${n} photo${n === 1 ? '' : 's'} growing in the grove so far`;

  const wall = document.getElementById('wall');
  buildWall(wall, n, PHOTOS);

  const backdrop = document.getElementById('modal-backdrop');
  const modalYear = document.getElementById('modal-year');
  const modalNote = document.getElementById('modal-note');
  const modalMeta = document.getElementById('modal-meta');
  const PINNED_MESSAGES = CONFIG.PINNED_MESSAGES || {};

  // Every photo's text is computed fresh, on the spot, from config.js.
  // Nothing is cached, nothing is re-rolled, so the exact same photo
  // always shows the exact same words, on any device, any time it's opened.
  function openRing(ringNum) {
    const pinned = PINNED_MESSAGES[ringNum];
    const memory = MEMORIES[ringNum];
    modalNote.textContent = pinned || generateMessage(ringNum, CONFIG, memory);
    modalYear.textContent = `Photo ${ringNum}`;
    modalMeta.textContent = ringNum === n
      ? 'This year\u2019s photo, fresh in the grove.'
      : 'An older photo, worth revisiting.';
    backdrop.classList.add('open');
  }

  wall.querySelectorAll('.polaroid').forEach(card => {
    const num = Number(card.dataset.ring);
    card.addEventListener('click', () => openRing(num));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openRing(num); }
    });
  });

  document.getElementById('modal-close').addEventListener('click', () => {
    backdrop.classList.remove('open');
  });
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) backdrop.classList.remove('open');
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') backdrop.classList.remove('open');
  });

  document.getElementById('open-latest').addEventListener('click', () => openRing(n));

  document.getElementById('surprise-me').addEventListener('click', () => {
    const random = Math.floor(Math.random() * n) + 1;
    openRing(random);
  });

  // easter egg: click the sticker for confetti and a bonus glam note.
  // This one's just for fun, unlike the yearly photos it's meant to be
  // different every time, so it still uses real randomness.
  const sticker = document.getElementById('easter-egg-sticker');
  if (sticker) {
    const triggerBonus = () => {
      burstConfetti();
      modalYear.textContent = 'Bonus';
      modalNote.textContent = pick(GLAM_LINES).charAt(0).toUpperCase() + pick(GLAM_LINES).slice(1) + '.';
      modalMeta.textContent = 'A little extra sparkle, no occasion needed.';
      backdrop.classList.add('open');
    };
    sticker.addEventListener('click', triggerBonus);
    sticker.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); triggerBonus(); }
    });
  }

  paintSparkles(document.getElementById('sparkle-field'));
}

document.addEventListener('DOMContentLoaded', init);
