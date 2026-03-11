import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';

const categories = [
  { key: 'all', label: 'All Products' },
  { key: 'keychains', label: 'Crochet Keychains' },
  { key: 'clips', label: 'Crochet Clips' },
];

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [products, setProducts] = useState({ keychains: [], clips: [] });

  useEffect(() => {
    fetch('/api/products')
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch(() => {});
  }, []);

  const allProducts = useMemo(() => [...products.keychains, ...products.clips], [products]);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return allProducts;
    if (activeCategory === 'keychains') return products.keychains;
    if (activeCategory === 'clips') return products.clips;
    return allProducts;
  }, [activeCategory, allProducts, products]);

  const handleCategoryChange = (key) => {
    setActiveCategory(key);
    if (key === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: key });
    }
  };

  return (
    <main className="pt-20 md:pt-24">
      {/* Page Header */}
      <section className="bg-gradient-to-br from-primary-50 via-cream to-primary-light/20 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary font-medium text-sm tracking-widest uppercase mb-3 block">Our Collection</span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading font-bold text-text-dark mb-4">
              Shop Handmade
            </h1>
            <p className="text-text-light text-base sm:text-lg max-w-xl mx-auto">
              Browse our handmade crochet collection — keychains, clips, and more, crafted with love.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filters & Products */}
      <section className="py-16 md:py-20 bg-offwhite">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-3 mb-12"
          >
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => handleCategoryChange(cat.key)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat.key
                    ? 'bg-primary text-white shadow-lg shadow-primary/25'
                    : 'bg-white text-text-dark hover:bg-primary-50 hover:text-primary border border-primary-light/30'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </motion.div>

          {/* Product Count */}
          <p className="text-center text-text-light text-sm mb-8">
            Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
          </p>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>

          {/* Empty State */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <p className="text-text-light text-lg">No products found in this category.</p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
