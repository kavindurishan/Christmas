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

// Start with an empty Christmas tree — wishes fill the tree as students post
const DEFAULT_WISHES = {
  panadura: [],
  negombo: [],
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
    return { panadura: [], negombo: [] };
  }
}

function writeWishes(data) {
  ensureDataFile();
  fs.writeFileSync(WISHES_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

function computeShuttleStats(list) {
  const count = list.length;
  const driverCount = list.filter((w) =>
    String(w.recipient || '').toLowerCase().includes('driver')
  ).length;
  const reactions = list.reduce(
    (sum, w) => sum + (w.reactions?.heart || 0) + (w.reactions?.tree || 0),
    0
  );
  return { count, driverCount, reactions };
}

function computeMergedStats(data) {
  const pan = computeShuttleStats(data.panadura);
  const neg = computeShuttleStats(data.negombo);
  return {
    panadura: { id: 'panadura', ...pan },
    negombo: { id: 'negombo', ...neg },
    total: {
      count: pan.count + neg.count,
      driverCount: pan.driverCount + neg.driverCount,
      reactions: pan.reactions + neg.reactions,
    },
  };
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.get('/api/shuttles', (_req, res) => {
  const data = readWishes();
  res.json(computeMergedStats(data));
});

app.get('/api/wishes', (_req, res) => {
  const data = readWishes();
  const combined = [
    ...data.panadura.map((w) => ({
      ...w,
      shuttleId: 'panadura',
      shuttleName: 'Panadura',
    })),
    ...data.negombo.map((w) => ({
      ...w,
      shuttleId: 'negombo',
      shuttleName: 'Negombo',
    })),
  ].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  res.json({
    wishes: combined,
    stats: computeMergedStats(data),
  });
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
  res.json({
    wishes: list,
    stats: computeShuttleStats(list),
  });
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
    return res
      .status(400)
      .json({ error: 'Please write a wish (at least 3 characters).' });
  }
  if (trimmedMessage.length > 400) {
    return res
      .status(400)
      .json({ error: 'Wish is too long (max 400 characters).' });
  }

  const cleanAuthor = isAnonymous
    ? 'Anonymous'
    : String(author).trim().slice(0, 40) || 'SLIIT Student';

  const newWish = {
    id: `${shuttleId.slice(0, 3)}-${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 6)}`,
    author: cleanAuthor,
    isAnonymous: Boolean(isAnonymous),
    batch: String(batch).trim().slice(0, 24),
    recipient: String(recipient).trim().slice(0, 40) || 'Driver Uncle',
    message: trimmedMessage,
    ornament: ['star', 'bell', 'gift', 'bauble', 'snowflake', 'santa'].includes(
      ornament
    )
      ? ornament
      : 'bauble',
    color: ['crimson', 'gold', 'emerald', 'midnight'].includes(color)
      ? color
      : 'crimson',
    reactions: { heart: 0, tree: 0 },
    createdAt: new Date().toISOString(),
  };

  const data = readWishes();
  data[shuttleId].unshift(newWish);
  writeWishes(data);

  res.status(201).json({
    wish: {
      ...newWish,
      shuttleId,
      shuttleName: shuttleId === 'panadura' ? 'Panadura' : 'Negombo',
    },
    stats: computeMergedStats(data),
  });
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

  res.json({
    wish,
    stats: computeMergedStats(data),
  });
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
  console.log(
    `SLIIT Shuttle Christmas Wishes server running on http://localhost:${PORT}`
  );
});
