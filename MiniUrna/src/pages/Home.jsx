import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Heart, Sparkles, Gift, Scissors } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import Marquee from '../components/Marquee';

const values = [
  { icon: Heart, title: 'Handmade with Love', desc: 'Every piece is crocheted by hand with care and dedication.' },
  { icon: Sparkles, title: 'Minimal & Aesthetic', desc: 'Clean, beautiful designs that complement any style.' },
  { icon: Gift, title: 'Perfect for Gifting', desc: 'Thoughtful handmade gifts that make every moment special.' },
  { icon: Scissors, title: 'One-of-a-Kind', desc: 'Each item is unique — no two pieces are exactly alike.' },
];

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    fetch('/api/products')
      .then((res) => res.json())
      .then((data) => {
        const all = [...data.keychains, ...data.clips];
        setFeaturedProducts(all.filter((p) => data.featured.includes(p.id)));
      })
      .catch(() => {});
  }, []);

  return (
    <main>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 via-cream to-primary-light/20 overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-light/30 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-heart-light/20 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className="inline-block bg-white/70 backdrop-blur-sm text-primary text-sm font-medium px-4 py-1.5 rounded-full mb-6 border border-primary-light/40">
              ✦ Handmade Crochet Accessories
            </span>

            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-heading font-bold text-text-dark leading-tight mb-4">
              Mini<span className="text-primary">Urna</span>
            </h1>

            <p className="text-xl sm:text-2xl md:text-3xl text-text-light font-heading italic mb-8">
              "Handmade with AnHa"
            </p>

            <p className="text-base sm:text-lg text-text-light max-w-xl mx-auto mb-10 leading-relaxed">
              Tiny handmade treasures crafted with love — crochet keychains, clips & accessories that add a touch of warmth to your everyday.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/shop"
                className="group flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full text-base font-medium hover:bg-primary-dark transition-all duration-300 hover:shadow-xl hover:shadow-primary/25"
              >
                Shop Now
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/about"
                className="flex items-center gap-2 bg-white/80 backdrop-blur-sm text-text-dark px-8 py-4 rounded-full text-base font-medium border border-primary-light/40 hover:bg-white hover:border-primary transition-all duration-300"
              >
                Our Story
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 rounded-full border-2 border-primary/40 flex items-start justify-center p-1.5">
            <div className="w-1.5 h-2.5 bg-primary rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Brand Introduction */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary font-medium text-sm tracking-widest uppercase mb-3 block">About the Brand</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-text-dark mb-6">
              Crafted with Love, <br className="hidden sm:block" />
              <span className="text-primary">One Stitch at a Time</span>
            </h2>
            <p className="text-text-light text-base sm:text-lg leading-relaxed">
              MiniUrna is a small handmade crochet brand born out of passion and creativity. Each piece — from keychains to clips — is carefully crocheted by hand, designed to be minimal, aesthetic, and full of love. Whether you're treating yourself or finding the perfect gift, our tiny handmade treasures are made to bring joy.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Marquee */}
      <Marquee />

      {/* Featured Products */}
      <section className="py-20 md:py-28 bg-offwhite">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="text-primary font-medium text-sm tracking-widest uppercase mb-3 block">Handpicked for You</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-text-dark">
              Featured Products
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {featuredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-center mt-12"
          >
            <Link
              to="/shop"
              className="group inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-medium hover:bg-primary-dark transition-all duration-300 hover:shadow-xl hover:shadow-primary/25"
            >
              Explore All Products
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="text-primary font-medium text-sm tracking-widest uppercase mb-3 block">Why MiniUrna</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-text-dark">
              Why Choose Us
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {values.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition-all duration-500 border border-primary-light/20 group"
              >
                <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <item.icon size={24} className="text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-heading font-semibold text-lg text-text-dark mb-2">{item.title}</h3>
                <p className="text-text-light text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28 bg-gradient-to-br from-primary to-heart relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 bg-white rounded-full blur-2xl" />
          <div className="absolute bottom-10 right-10 w-60 h-60 bg-white rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-white mb-6">
              Find Your Perfect <br />Handmade Treasure
            </h2>
            <p className="text-white/80 text-base sm:text-lg mb-10 leading-relaxed">
              From cute keychains to aesthetic clips — discover something special, handmade just for you.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/shop"
                className="group flex items-center gap-2 bg-white text-primary px-8 py-4 rounded-full font-medium hover:bg-cream transition-all duration-300 hover:shadow-xl"
              >
                Shop Now
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/contact"
                className="flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-full font-medium border border-white/30 hover:bg-white/20 transition-all duration-300"
              >
                Explore Handmade
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
