import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, Scissors, Eye, Sparkles, Gift, Palette, ArrowRight } from 'lucide-react';

const processSteps = [
  { icon: Sparkles, title: 'Inspiration', desc: 'Every piece starts with an idea — inspired by nature, aesthetics, and the joy of handmade.' },
  { icon: Palette, title: 'Design', desc: 'Colors and patterns are carefully chosen to create something minimal yet beautiful.' },
  { icon: Scissors, title: 'Crafting', desc: 'Each item is crocheted stitch by stitch, ensuring quality and uniqueness in every piece.' },
  { icon: Eye, title: 'Finishing', desc: 'Every detail is inspected with love — because perfection lies in the little things.' },
];

const brandValues = [
  { icon: Heart, title: 'Handmade', desc: 'Every product is made entirely by hand — no machines, no shortcuts, only love.' },
  { icon: Sparkles, title: 'Minimalism', desc: 'We believe beauty lies in simplicity — clean designs that speak for themselves.' },
  { icon: Gift, title: 'Thoughtful Gifting', desc: 'Our pieces are crafted to be perfect gifts — small tokens with big meaning.' },
  { icon: Palette, title: 'Aesthetic Living', desc: 'Adding a touch of handmade charm to everyday life — cozy, warm, and intentional.' },
];

export default function About() {
  return (
    <main className="pt-20 md:pt-24">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-50 via-cream to-primary-light/20 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary font-medium text-sm tracking-widest uppercase mb-3 block">Our Story</span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading font-bold text-text-dark mb-4">
              About MiniUrna
            </h1>
            <p className="text-text-light text-base sm:text-lg max-w-xl mx-auto">
              A handmade journey of love, creativity, and tiny treasures.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-primary-light/30">
                  <img
                    src="https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=600&q=80"
                    alt="Handmade crochet work"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary rounded-2xl flex items-center justify-center shadow-lg">
                  <Heart size={32} className="text-white" />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-primary font-medium text-sm tracking-widest uppercase mb-3 block">How It Started</span>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold text-text-dark mb-6">
                From a Hobby to a <span className="text-primary">Handmade Brand</span>
              </h2>
              <div className="space-y-4 text-text-light leading-relaxed">
                <p>
                  MiniUrna was born from a simple love for crochet. What started as a creative hobby — making tiny keychains and clips for friends and family — soon blossomed into something more meaningful.
                </p>
                <p>
                  Each piece carries a story. Every stitch is made with intention, every color chosen with care. We believe that handmade things hold a special kind of magic — they're crafted with heart, and that warmth travels with every piece.
                </p>
                <p>
                  Today, MiniUrna is a little brand with a big heart, dedicated to bringing joy through tiny handmade treasures that are as unique as the people who carry them.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Handmade Process */}
      <section className="py-20 md:py-28 bg-offwhite">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="text-primary font-medium text-sm tracking-widest uppercase mb-3 block">Our Process</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-text-dark">
              How We Create
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative"
              >
                {/* Step number */}
                <span className="absolute -top-3 -left-2 text-6xl font-heading font-bold text-primary/10">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <div className="relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all duration-500 border border-primary-light/20 h-full">
                  <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center mb-5">
                    <step.icon size={22} className="text-primary" />
                  </div>
                  <h3 className="font-heading font-semibold text-lg text-text-dark mb-2">{step.title}</h3>
                  <p className="text-text-light text-sm leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Values */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="text-primary font-medium text-sm tracking-widest uppercase mb-3 block">What Drives Us</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-text-dark">
              Our Values & Inspiration
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
            {brandValues.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all duration-500 border border-primary-light/20 flex gap-5"
              >
                <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center shrink-0">
                  <value.icon size={22} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-lg text-text-dark mb-1">{value.title}</h3>
                  <p className="text-text-light text-sm leading-relaxed">{value.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-24 bg-gradient-to-br from-primary to-heart text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold mb-6">
              Ready to Explore?
            </h2>
            <p className="text-white/80 text-base sm:text-lg mb-10">
              Discover our collection of handmade crochet treasures.
            </p>
            <Link
              to="/shop"
              className="group inline-flex items-center gap-2 bg-white text-primary px-8 py-4 rounded-full font-medium hover:bg-cream transition-all duration-300 hover:shadow-xl"
            >
              Shop Now
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
