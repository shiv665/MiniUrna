import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LogIn, LogOut, Plus, Pencil, Trash2, Star, StarOff,
  Package, Save, X, AlertCircle, Eye, EyeOff,
} from 'lucide-react';

const API = '/api';

function useAdmin() {
  const [token, setToken] = useState(() => sessionStorage.getItem('miniurna_token'));

  const login = async (username, password) => {
    const res = await fetch(`${API}/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    if (!res.ok) throw new Error('Invalid credentials');
    const { token: t } = await res.json();
    sessionStorage.setItem('miniurna_token', t);
    setToken(t);
  };

  const logout = () => {
    sessionStorage.removeItem('miniurna_token');
    setToken(null);
  };

  const authFetch = useCallback(async (url, options = {}) => {
    const res = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
        ...options.headers,
      },
    });
    if (res.status === 401) {
      logout();
      throw new Error('Session expired');
    }
    return res;
  }, [token]);

  return { token, login, logout, authFetch };
}

// ─── Login Form ───
function LoginForm({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await onLogin(username, password);
    } catch {
      setError('Invalid username or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="pt-20 md:pt-24 min-h-screen bg-cream flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md mx-4"
      >
        <div className="bg-white rounded-2xl p-8 md:p-10 shadow-lg border border-primary-light/20">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-primary-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Package size={28} className="text-primary" />
            </div>
            <h1 className="text-2xl font-heading font-bold text-text-dark">Admin Panel</h1>
            <p className="text-text-light text-sm mt-1">MiniUrna Product Management</p>
          </div>

          {error && (
            <div className="flex items-center gap-2 bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm mb-6 border border-red-200">
              <AlertCircle size={16} /> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="admin-user" className="block text-sm font-medium text-text-dark mb-1.5">Username</label>
              <input
                id="admin-user"
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-primary-light/30 bg-cream/50 text-text-dark focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                placeholder="Enter username"
                autoComplete="username"
              />
            </div>

            <div>
              <label htmlFor="admin-pass" className="block text-sm font-medium text-text-dark mb-1.5">Password</label>
              <div className="relative">
                <input
                  id="admin-pass"
                  type={showPass ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 pr-12 rounded-xl border border-primary-light/30 bg-cream/50 text-text-dark focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                  placeholder="Enter password"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-text-light hover:text-primary transition-colors"
                >
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-primary text-white px-6 py-3.5 rounded-xl font-medium hover:bg-primary-dark transition-all duration-300 disabled:opacity-50"
            >
              <LogIn size={18} />
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        </div>
      </motion.div>
    </main>
  );
}

// ─── Product Form Modal ───
function ProductForm({ product, onSave, onCancel, saving }) {
  const [form, setForm] = useState({
    name: product?.name || '',
    price: product?.price || '',
    category: product?.category || 'Crochet Keychains',
    description: product?.description || '',
    image: product?.image || '',
    featured: product?.featured || false,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...form, price: Number(form.price) });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="bg-white rounded-2xl p-6 md:p-8 w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-heading font-bold text-text-dark">
            {product ? 'Edit Product' : 'Add New Product'}
          </h3>
          <button onClick={onCancel} className="p-2 hover:bg-primary-50 rounded-xl transition-colors">
            <X size={20} className="text-text-light" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-dark mb-1">Product Name *</label>
            <input
              type="text"
              required
              maxLength={100}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-primary-light/30 bg-cream/50 text-text-dark focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
              placeholder="e.g., Bow Keychain"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-dark mb-1">Price (₹) *</label>
              <input
                type="number"
                required
                min="1"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-primary-light/30 bg-cream/50 text-text-dark focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                placeholder="149"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-dark mb-1">Category *</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-primary-light/30 bg-cream/50 text-text-dark focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
              >
                <option value="Crochet Keychains">Crochet Keychains</option>
                <option value="Crochet Clips">Crochet Clips</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-dark mb-1">Description</label>
            <textarea
              rows={3}
              maxLength={500}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-primary-light/30 bg-cream/50 text-text-dark focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all resize-none"
              placeholder="Short description of the product..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-dark mb-1">Image URL</label>
            <input
              type="url"
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-primary-light/30 bg-cream/50 text-text-dark focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
              placeholder="Paste Google Drive / Imgur / Postimages link here..."
            />
            <div className="mt-2 p-3 rounded-xl bg-primary-50/50 border border-primary-light/20">
              <p className="text-xs font-semibold text-primary mb-1.5">📸 Image link kaise banayein?</p>
              <ul className="text-xs text-text-light space-y-1">
                <li><strong>Google Drive:</strong> Photo upload karein → Right click → "Share" → "Anyone with link" → Link copy karein → Link mein <code className="bg-white px-1 rounded text-primary">/file/d/FILE_ID/</code> wala part lein aur aise banayein: <code className="bg-white px-1 rounded text-primary break-all">https://drive.google.com/uc?export=view&id=FILE_ID</code></li>
                <li><strong>Postimages.org (Easy!):</strong> <a href="https://postimages.org" target="_blank" rel="noopener noreferrer" className="text-primary underline">postimages.org</a> pe jaayein → Photo upload karein → "Direct link" copy karein aur yahan paste karein</li>
                <li><strong>Imgur:</strong> <a href="https://imgur.com/upload" target="_blank" rel="noopener noreferrer" className="text-primary underline">imgur.com/upload</a> pe photo upload karein → Right click on image → "Copy image address" → yahan paste karein</li>
              </ul>
            </div>
            {form.image && (
              <div className="mt-2 flex items-center gap-3">
                <div className="w-20 h-20 rounded-xl overflow-hidden bg-cream border border-primary-light/20">
                  <img src={form.image} alt="Preview" className="w-full h-full object-cover" />
                </div>
                <span className="text-xs text-green-600 font-medium">✅ Preview dikh raha hai — image sahi hai!</span>
              </div>
            )}
          </div>

          <label className="flex items-center gap-3 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              className="w-5 h-5 rounded border-primary-light/30 text-primary focus:ring-primary/30 accent-primary"
            />
            <span className="text-sm font-medium text-text-dark">Featured on homepage</span>
          </label>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 px-4 py-3 rounded-xl border border-primary-light/30 text-text-dark font-medium hover:bg-primary-50 transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="flex-1 flex items-center justify-center gap-2 bg-primary text-white px-4 py-3 rounded-xl font-medium hover:bg-primary-dark transition-all disabled:opacity-50"
            >
              <Save size={16} />
              {saving ? 'Saving...' : product ? 'Update' : 'Add Product'}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}

// ─── Admin Dashboard ───
function Dashboard({ authFetch, onLogout }) {
  const [products, setProducts] = useState({ keychains: [], clips: [], featured: [] });
  const [showGuide, setShowGuide] = useState(false);
  const [loading, setLoading] = useState(true);
  const [editingProduct, setEditingProduct] = useState(null); // null = closed, {} = new, product = edit
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const fetchProducts = useCallback(async () => {
    try {
      const res = await fetch(`${API}/products`);
      const data = await res.json();
      setProducts(data);
    } catch {
      /* ignore */
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  const allProducts = [...products.keychains, ...products.clips];

  const handleSave = async (formData) => {
    setSaving(true);
    try {
      if (editingProduct?.id) {
        // Update
        await authFetch(`${API}/admin/products/${editingProduct.id}`, {
          method: 'PUT',
          body: JSON.stringify(formData),
        });
      } else {
        // Create
        await authFetch(`${API}/admin/products`, {
          method: 'POST',
          body: JSON.stringify(formData),
        });
      }
      setEditingProduct(null);
      await fetchProducts();
    } catch {
      /* ignore */
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    setDeletingId(id);
    try {
      await authFetch(`${API}/admin/products/${id}`, { method: 'DELETE' });
      await fetchProducts();
    } catch {
      /* ignore */
    } finally {
      setDeletingId(null);
    }
  };

  const handleToggleFeatured = async (id) => {
    try {
      await authFetch(`${API}/admin/products/${id}/featured`, { method: 'PATCH' });
      await fetchProducts();
    } catch {
      /* ignore */
    }
  };

  if (loading) {
    return (
      <main className="pt-20 md:pt-24 min-h-screen bg-cream flex items-center justify-center">
        <div className="text-text-light">Loading products...</div>
      </main>
    );
  }

  return (
    <main className="pt-20 md:pt-24 min-h-screen bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-heading font-bold text-text-dark">Admin Dashboard</h1>
            <p className="text-text-light text-sm mt-1">Manage your MiniUrna products</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setEditingProduct({})}
              className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl font-medium hover:bg-primary-dark transition-all duration-300 hover:shadow-lg hover:shadow-primary/25"
            >
              <Plus size={18} /> Add Product
            </button>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-primary-light/30 text-text-dark font-medium hover:bg-primary-50 transition-all"
            >
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Products', value: allProducts.length, color: 'bg-primary-50 text-primary' },
            { label: 'Keychains', value: products.keychains.length, color: 'bg-blue-50 text-blue-600' },
            { label: 'Clips', value: products.clips.length, color: 'bg-green-50 text-green-600' },
            { label: 'Featured', value: products.featured.length, color: 'bg-amber-50 text-amber-600' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white rounded-2xl p-5 shadow-sm border border-primary-light/20">
              <p className="text-text-light text-xs uppercase tracking-wider mb-1">{stat.label}</p>
              <p className={`text-3xl font-bold ${stat.color.split(' ')[1]}`}>{stat.value}</p>
            </div>
          ))}
        </div>

        {/* How to Use Guide */}
        <div className="mb-8">
          <button
            onClick={() => setShowGuide(!showGuide)}
            className="w-full flex items-center justify-between bg-white rounded-2xl px-6 py-4 shadow-sm border border-primary-light/20 hover:bg-primary-50/30 transition-colors"
          >
            <span className="text-sm font-semibold text-text-dark">📖 Product kaise add/edit karein? (Guide)</span>
            <span className="text-primary text-lg">{showGuide ? '▲' : '▼'}</span>
          </button>
          <AnimatePresence>
            {showGuide && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="bg-white rounded-b-2xl px-6 py-5 border border-t-0 border-primary-light/20 space-y-4">
                  <div>
                    <h3 className="text-sm font-bold text-primary mb-2">🆕 Naya Product Add karna</h3>
                    <ol className="text-xs text-text-light space-y-1 list-decimal list-inside">
                      <li><strong>"+ Add Product"</strong> button dabayein (upar right side mein)</li>
                      <li>Product ka <strong>naam, price, category</strong> (Keychains / Clips) bharein</li>
                      <li>Short <strong>description</strong> likhein</li>
                      <li><strong>Image link</strong> paste karein (neeche bataya hai kaise banayein)</li>
                      <li>Agar homepage pe dikhana hai toh <strong>"Featured on homepage"</strong> tick karein</li>
                      <li><strong>"Add Product"</strong> click karein — bas ho gaya! ✅</li>
                    </ol>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-primary mb-2">📸 Image Link Kaise Banayein?</h3>
                    <div className="space-y-2">
                      <div className="bg-green-50 rounded-xl p-3">
                        <p className="text-xs font-bold text-green-700 mb-1">✅ Sabse Easy: Postimages.org</p>
                        <ol className="text-xs text-green-800 list-decimal list-inside space-y-0.5">
                          <li><a href="https://postimages.org" target="_blank" rel="noopener noreferrer" className="underline">postimages.org</a> open karein</li>
                          <li>"Choose images" se photo select karein</li>
                          <li>Upload hone ke baad <strong>"Direct link"</strong> copy karein</li>
                          <li>Admin panel mein Image URL mein paste karein</li>
                        </ol>
                      </div>
                      <div className="bg-blue-50 rounded-xl p-3">
                        <p className="text-xs font-bold text-blue-700 mb-1">📁 Google Drive se</p>
                        <ol className="text-xs text-blue-800 list-decimal list-inside space-y-0.5">
                          <li>Google Drive mein photo upload karein</li>
                          <li>Photo pe right click → <strong>"Share"</strong> → <strong>"Anyone with the link"</strong> select karein</li>
                          <li>Link copy karein — usme <code className="bg-white px-1 rounded">FILE_ID</code> hoga</li>
                          <li>Ye link banayein: <code className="bg-white px-1 rounded break-all">https://drive.google.com/uc?export=view&id=FILE_ID</code></li>
                          <li>Yahan paste karein — preview dikhega toh sahi hai ✅</li>
                        </ol>
                      </div>
                      <div className="bg-purple-50 rounded-xl p-3">
                        <p className="text-xs font-bold text-purple-700 mb-1">🖼️ Imgur se</p>
                        <ol className="text-xs text-purple-800 list-decimal list-inside space-y-0.5">
                          <li><a href="https://imgur.com/upload" target="_blank" rel="noopener noreferrer" className="underline">imgur.com/upload</a> pe photo upload karein</li>
                          <li>Image pe right click → <strong>"Copy image address"</strong></li>
                          <li>Yahan paste karein</li>
                        </ol>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-primary mb-2">✏️ Product Edit / Delete karna</h3>
                    <ul className="text-xs text-text-light space-y-1 list-disc list-inside">
                      <li>Product ke saamne <strong>pencil icon ✏️</strong> = Edit (naam, price, image, etc. change karein)</li>
                      <li>Product ke saamne <strong>trash icon 🗑️</strong> = Delete (permanent hata dega)</li>
                      <li><strong>Star ⭐</strong> click = Homepage pe featured section mein dikhega / hatega</li>
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Products Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-primary-light/20 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-primary-50/50 text-left">
                  <th className="px-6 py-4 text-xs font-semibold text-text-dark uppercase tracking-wider">Product</th>
                  <th className="px-6 py-4 text-xs font-semibold text-text-dark uppercase tracking-wider hidden sm:table-cell">Category</th>
                  <th className="px-6 py-4 text-xs font-semibold text-text-dark uppercase tracking-wider">Price</th>
                  <th className="px-6 py-4 text-xs font-semibold text-text-dark uppercase tracking-wider hidden md:table-cell">Featured</th>
                  <th className="px-6 py-4 text-xs font-semibold text-text-dark uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-primary-light/10">
                {allProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-cream/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl overflow-hidden bg-cream shrink-0">
                          {product.image ? (
                            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-text-light">
                              <Package size={18} />
                            </div>
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-text-dark text-sm">{product.name}</p>
                          <p className="text-text-light text-xs line-clamp-1 sm:hidden">{product.category}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 hidden sm:table-cell">
                      <span className="text-xs font-medium px-3 py-1 rounded-full bg-primary-50 text-primary">
                        {product.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-semibold text-text-dark">₹{product.price}</td>
                    <td className="px-6 py-4 hidden md:table-cell">
                      <button
                        onClick={() => handleToggleFeatured(product.id)}
                        className="p-1.5 rounded-lg hover:bg-primary-50 transition-colors"
                        title={products.featured.includes(product.id) ? 'Remove from featured' : 'Add to featured'}
                      >
                        {products.featured.includes(product.id) ? (
                          <Star size={18} className="text-amber-500 fill-amber-500" />
                        ) : (
                          <StarOff size={18} className="text-text-light/40" />
                        )}
                      </button>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() =>
                            setEditingProduct({
                              ...product,
                              featured: products.featured.includes(product.id),
                            })
                          }
                          className="p-2 rounded-lg hover:bg-blue-50 text-blue-600 transition-colors"
                          title="Edit"
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(product.id)}
                          disabled={deletingId === product.id}
                          className="p-2 rounded-lg hover:bg-red-50 text-red-500 transition-colors disabled:opacity-50"
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {allProducts.length === 0 && (
            <div className="text-center py-16">
              <Package size={40} className="text-text-light/30 mx-auto mb-3" />
              <p className="text-text-light">No products yet. Click "Add Product" to get started.</p>
            </div>
          )}
        </div>
      </div>

      {/* Product Form Modal */}
      <AnimatePresence>
        {editingProduct !== null && (
          <ProductForm
            product={editingProduct?.id ? editingProduct : null}
            onSave={handleSave}
            onCancel={() => setEditingProduct(null)}
            saving={saving}
          />
        )}
      </AnimatePresence>
    </main>
  );
}

// ─── Main Admin Page ───
export default function Admin() {
  const { token, login, logout, authFetch } = useAdmin();

  if (!token) {
    return <LoginForm onLogin={login} />;
  }

  return <Dashboard authFetch={authFetch} onLogout={logout} />;
}
