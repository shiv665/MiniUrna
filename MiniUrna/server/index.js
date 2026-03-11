import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;
const JWT_SECRET = process.env.JWT_SECRET || 'miniurna-secret-key-change-in-production';
const DATA_PATH = join(__dirname, 'data', 'products.json');
const DIST_PATH = join(__dirname, '..', 'dist');

// ─── Admin credentials (change these) ───
const ADMIN_USERNAME = process.env.ADMIN_USER || 'admin';
const ADMIN_PASSWORD = process.env.ADMIN_PASS || 'miniurna2026';

// ─── Middleware ───
app.use(cors({ credentials: true }));
app.use(express.json());

// ─── Serve built React frontend ───
import { existsSync } from 'fs';
const hasDist = existsSync(DIST_PATH);
if (hasDist) {
  app.use(express.static(DIST_PATH, { index: 'index.html' }));
}

// ─── Helpers ───
function readProducts() {
  return JSON.parse(readFileSync(DATA_PATH, 'utf-8'));
}

function writeProducts(data) {
  writeFileSync(DATA_PATH, JSON.stringify(data, null, 4), 'utf-8');
}

function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  try {
    const decoded = jwt.verify(authHeader.split(' ')[1], JWT_SECRET);
    req.admin = decoded;
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}

// ─── Public Routes ───

// Get all products
app.get('/api/products', (req, res) => {
  try {
    const data = readProducts();
    res.json(data);
  } catch {
    res.status(500).json({ error: 'Failed to read products' });
  }
});

// ─── Admin Auth ───

app.post('/api/admin/login', (req, res) => {
  const { username, password } = req.body;
  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    const token = jwt.sign({ role: 'admin' }, JWT_SECRET, { expiresIn: '8h' });
    return res.json({ token });
  }
  return res.status(401).json({ error: 'Invalid credentials' });
});

// Verify token is still valid
app.get('/api/admin/verify', authMiddleware, (req, res) => {
  res.json({ valid: true });
});

// ─── Admin Product CRUD ───

// Add a product
app.post('/api/admin/products', authMiddleware, (req, res) => {
  try {
    const data = readProducts();
    const { name, price, category, description, image, featured } = req.body;

    if (!name || !price || !category) {
      return res.status(400).json({ error: 'Name, price, and category are required' });
    }

    // Generate next ID
    const allProducts = [...data.keychains, ...data.clips];
    const nextId = allProducts.length > 0 ? Math.max(...allProducts.map(p => p.id)) + 1 : 1;

    const newProduct = {
      id: nextId,
      name: String(name).slice(0, 100),
      price: Number(price),
      category: String(category),
      description: String(description || '').slice(0, 500),
      image: String(image || ''),
    };

    // Add to the right category array
    if (category === 'Crochet Clips') {
      data.clips.push(newProduct);
    } else {
      data.keychains.push(newProduct);
    }

    // Toggle featured
    if (featured) {
      data.featured.push(nextId);
    }

    writeProducts(data);
    res.status(201).json(newProduct);
  } catch {
    res.status(500).json({ error: 'Failed to add product' });
  }
});

// Update a product
app.put('/api/admin/products/:id', authMiddleware, (req, res) => {
  try {
    const data = readProducts();
    const id = Number(req.params.id);
    const { name, price, category, description, image, featured } = req.body;

    let found = false;

    // Find and update in keychains
    for (let i = 0; i < data.keychains.length; i++) {
      if (data.keychains[i].id === id) {
        if (name) data.keychains[i].name = String(name).slice(0, 100);
        if (price) data.keychains[i].price = Number(price);
        if (description !== undefined) data.keychains[i].description = String(description).slice(0, 500);
        if (image) data.keychains[i].image = String(image);
        if (category) data.keychains[i].category = String(category);
        found = data.keychains[i];
        break;
      }
    }

    // Find and update in clips
    if (!found) {
      for (let i = 0; i < data.clips.length; i++) {
        if (data.clips[i].id === id) {
          if (name) data.clips[i].name = String(name).slice(0, 100);
          if (price) data.clips[i].price = Number(price);
          if (description !== undefined) data.clips[i].description = String(description).slice(0, 500);
          if (image) data.clips[i].image = String(image);
          if (category) data.clips[i].category = String(category);
          found = data.clips[i];
          break;
        }
      }
    }

    if (!found) return res.status(404).json({ error: 'Product not found' });

    // Update featured
    if (featured === true && !data.featured.includes(id)) {
      data.featured.push(id);
    } else if (featured === false) {
      data.featured = data.featured.filter(fid => fid !== id);
    }

    writeProducts(data);
    res.json(found);
  } catch {
    res.status(500).json({ error: 'Failed to update product' });
  }
});

// Delete a product
app.delete('/api/admin/products/:id', authMiddleware, (req, res) => {
  try {
    const data = readProducts();
    const id = Number(req.params.id);

    const keychainLen = data.keychains.length;
    const clipLen = data.clips.length;

    data.keychains = data.keychains.filter(p => p.id !== id);
    data.clips = data.clips.filter(p => p.id !== id);
    data.featured = data.featured.filter(fid => fid !== id);

    if (data.keychains.length === keychainLen && data.clips.length === clipLen) {
      return res.status(404).json({ error: 'Product not found' });
    }

    writeProducts(data);
    res.json({ success: true });
  } catch {
    res.status(500).json({ error: 'Failed to delete product' });
  }
});

// Toggle featured
app.patch('/api/admin/products/:id/featured', authMiddleware, (req, res) => {
  try {
    const data = readProducts();
    const id = Number(req.params.id);

    const allProducts = [...data.keychains, ...data.clips];
    if (!allProducts.find(p => p.id === id)) {
      return res.status(404).json({ error: 'Product not found' });
    }

    if (data.featured.includes(id)) {
      data.featured = data.featured.filter(fid => fid !== id);
    } else {
      data.featured.push(id);
    }

    writeProducts(data);
    res.json({ featured: data.featured });
  } catch {
    res.status(500).json({ error: 'Failed to update featured' });
  }
});

// ─── SPA fallback — serve index.html for all non-API routes ───
if (hasDist) {
  app.use((req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(join(DIST_PATH, 'index.html'));
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`MiniUrna server running on http://localhost:${PORT}`);
});
