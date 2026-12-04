import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const DATA_DIR = path.join(__dirname, 'data');
const WISHES_FILE = path.join(DATA_DIR, 'wishes.json');

const VALID_SHUTTLES = ['panadura', 'negombo'];

const DEFAULT_WISHES = {
  panadura: [
    {
      id: 'pan-1',
      author: 'Kasun Perera',
      isAnonymous: false,
      batch: 'Y2S2 IT',
      recipient: 'Driver Uncle',
      message:
        'Merry Christmas Uncle! Thank you for waking up early every morning and getting us to SLIIT safely even in heavy rain and traffic. Wishing you and your family a blessed holiday!',
      ornament: 'star',
      color: 'gold',
      reactions: { heart: 12, tree: 5 },
      createdAt: '2026-12-04T06:30:00.000Z',
    },
    {
      id: 'pan-2',
      author: 'Anonymous',
      isAnonymous: true,
      batch: 'Y3S1 SE',
      recipient: 'Driver & Helper',
      message:
        'Best shuttle crew ever! Thank you for always waiting an extra minute when we run from the hostel gate. Have a joyful Christmas! 🎄🚌',
      ornament: 'bell',
      color: 'crimson',
      reactions: { heart: 9, tree: 7 },
      createdAt: '2026-12-04T07:15:00.000Z',
    },
    {
      id: 'pan-3',
      author: 'Dilani & Friends',
      isAnonymous: false,
      batch: 'Y1S2 BM',
      recipient: 'Everyone in the Shuttle',
      message:
        'Merry Christmas Panadura shuttle gang! Good luck with finals and enjoy the holidays!',
      ornament: 'gift',
      color: 'emerald',
      reactions: { heart: 6, tree: 4 },
      createdAt: '2026-12-04T08:00:00.000Z',
    },
  ],
  negombo: [
    {
      id: 'neg-1',
      author: 'Shenal Fernando',
      isAnonymous: false,
      batch: 'Y3S2 CSNE',
      recipient: 'Driver Uncle',
      message:
        'Subha Naththalak Uncle! Thank you for driving us smoothly from Negombo to Malabe all year. Your patience and kindness mean so much to all of us!',
      ornament: 'santa',
      color: 'crimson',
      reactions: { heart: 14, tree: 8 },
      createdAt: '2026-12-04T06:45:00.000Z',
    },
    {
      id: 'neg-2',
      author: 'Nethmi',
      isAnonymous: false,
      batch: 'Y2S1 DS',
      recipient: 'Driver & Helper',
      message:
        'Merry Christmas to our Negombo shuttle Uncle & Ayya! Thank you for the good music and safe rides back home after exhausting lab days. ❄️✨',
      ornament: 'snowflake',
      color: 'midnight',
      reactions: { heart: 10, tree: 6 },
      createdAt: '2026-12-04T07:30:00.000Z',
    },
    {
      id: 'neg-3',
      author: 'Anonymous',
      isAnonymous: true,
      batch: 'Y1S1 IT',
      recipient: 'Everyone in the Shuttle',
      message:
        'Happy Christmas Negombo bus fam! Hope everyone gets great GPA this semester and a relaxing break!',
      ornament: 'bauble',
      color: 'gold',
      reactions: { heart: 5, tree: 3 },
      createdAt: '2026-12-04T08:20:00.000Z',
    },
  ],
};

function ensureDataFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(WISHES_FILE)) {
    fs.writeFileSync(WISHES_FILE, JSON.stringify(DEFAULT_WISHES, null, 2), 'utf-8');
  }
}

function readWishes() {
  ensureDataFile();
  try {
    const raw = fs.readFileSync(WISHES_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return {
      panadura: Array.isArray(parsed.panadura) ? parsed.panadura : [],
      negombo: Array.isArray(parsed.negombo) ? parsed.negombo : [],
    };
  } catch {
    return { ...DEFAULT_WISHES };
  }
}

function writeWishes(data) {
  ensureDataFile();
  fs.writeFileSync(WISHES_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.get('/api/shuttles', (_req, res) => {
  const data = readWishes();
  res.json({
    panadura: {
      id: 'panadura',
      count: data.panadura.length,
    },
    negombo: {
      id: 'negombo',
      count: data.negombo.length,
    },
  });
});

app.get('/api/wishes', (_req, res) => {
  const data = readWishes();
  const combined = [
    ...data.panadura.map((w) => ({ ...w, shuttleId: 'panadura', shuttleName: 'Panadura' })),
    ...data.negombo.map((w) => ({ ...w, shuttleId: 'negombo', shuttleName: 'Negombo' })),
  ].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  res.json({ wishes: combined });
});

app.get('/api/wishes/:shuttleId', (req, res) => {
  const { shuttleId } = req.params;
  if (!VALID_SHUTTLES.includes(shuttleId)) {
    return res.status(404).json({ error: 'Shuttle not found' });
  }
  const data = readWishes();
  const list = [...data[shuttleId]].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  res.json({ wishes: list });
});

app.post('/api/wishes/:shuttleId', (req, res) => {
  const { shuttleId } = req.params;
  if (!VALID_SHUTTLES.includes(shuttleId)) {
    return res.status(404).json({ error: 'Shuttle not found' });
  }

  const {
    author = '',
    isAnonymous = false,
    batch = '',
    recipient = 'Driver Uncle',
    message = '',
    ornament = 'bauble',
    color = 'crimson',
  } = req.body || {};

  const trimmedMessage = String(message).trim();
  if (!trimmedMessage || trimmedMessage.length < 3) {
    return res.status(400).json({ error: 'Please write a wish (at least 3 characters).' });
  }
  if (trimmedMessage.length > 400) {
    return res.status(400).json({ error: 'Wish is too long (max 400 characters).' });
  }

  const cleanAuthor = isAnonymous
    ? 'Anonymous'
    : String(author).trim().slice(0, 40) || 'SLIIT Student';

  const newWish = {
    id: `${shuttleId.slice(0, 3)}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    author: cleanAuthor,
    isAnonymous: Boolean(isAnonymous),
    batch: String(batch).trim().slice(0, 24),
    recipient: String(recipient).trim().slice(0, 40) || 'Driver Uncle',
    message: trimmedMessage,
    ornament: ['star', 'bell', 'gift', 'bauble', 'snowflake', 'santa'].includes(ornament)
      ? ornament
      : 'bauble',
    color: ['crimson', 'gold', 'emerald', 'midnight'].includes(color) ? color : 'crimson',
    reactions: { heart: 0, tree: 0 },
    createdAt: new Date().toISOString(),
  };

  const data = readWishes();
  data[shuttleId].unshift(newWish);
  writeWishes(data);

  res.status(201).json({ wish: newWish });
});

app.post('/api/wishes/:shuttleId/:wishId/react', (req, res) => {
  const { shuttleId, wishId } = req.params;
  const { type } = req.body || {};
  if (!VALID_SHUTTLES.includes(shuttleId)) {
    return res.status(404).json({ error: 'Shuttle not found' });
  }
  if (!['heart', 'tree'].includes(type)) {
    return res.status(400).json({ error: 'Invalid reaction type' });
  }

  const data = readWishes();
  const wish = data[shuttleId].find((w) => w.id === wishId);
  if (!wish) {
    return res.status(404).json({ error: 'Wish not found' });
  }

  wish.reactions = wish.reactions || { heart: 0, tree: 0 };
  wish.reactions[type] = (wish.reactions[type] || 0) + 1;
  writeWishes(data);

  res.json({ wish });
});

// Serve built frontend in production
const distDir = path.join(__dirname, '..', 'dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.use((_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, '0.0.0.0', () => {
  ensureDataFile();
  console.log(`SLIIT Shuttle Christmas Wishes server running on http://localhost:${PORT}`);
});
