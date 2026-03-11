import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Instagram, Mail, Send, ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'How long does shipping take?',
    a: 'Orders are handmade after confirmation, so please allow 3–7 business days for preparation. Shipping typically takes 3–5 business days depending on your location.',
  },
  {
    q: 'Do you accept custom orders?',
    a: 'Yes! We love creating custom pieces. Reach out to us via WhatsApp or Instagram with your idea, and we\'ll work with you to make it happen.',
  },
  {
    q: 'How do I care for my crochet product?',
    a: 'Handle gently and avoid heavy pulling. To clean, use a damp cloth or hand wash gently with mild soap. Let it air dry completely. Avoid machine washing.',
  },
  {
    q: 'What is your return policy?',
    a: 'Since each item is handmade with love, we don\'t accept returns or exchanges. However, if your item arrives damaged, please contact us within 48 hours and we\'ll make it right.',
  },
  {
    q: 'Can I track my order?',
    a: 'Yes! Once your order is shipped, we\'ll share the tracking details via WhatsApp or Instagram.',
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Build mailto link as a simple no-backend contact solution
    const subject = encodeURIComponent(`Message from ${formData.name} via MiniUrna`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`);
    window.location.href = `mailto:miniurna@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 4000);
  };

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
            <span className="text-primary font-medium text-sm tracking-widest uppercase mb-3 block">Get in Touch</span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading font-bold text-text-dark mb-4">
              Contact Us
            </h1>
            <p className="text-text-light text-base sm:text-lg max-w-xl mx-auto">
              Have a question or want to place an order? We'd love to hear from you!
            </p>
          </motion.div>
        </div>
      </section>

      {/* Order Buttons + Contact Form */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Left — Order & Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl sm:text-3xl font-heading font-bold text-text-dark mb-6">
                Order & Connect
              </h2>
              <p className="text-text-light mb-8 leading-relaxed">
                The easiest way to order is through WhatsApp or Instagram. Just send us a message with the product you'd like, and we'll take care of the rest!
              </p>

              <div className="space-y-4 mb-10">
                <a
                  href="https://wa.me/919999999999?text=Hi!%20I%27d%20like%20to%20order%20from%20MiniUrna."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 bg-green-500 text-white px-6 py-4 rounded-2xl font-medium hover:bg-green-600 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/25 group"
                >
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <MessageCircle size={24} />
                  </div>
                  <div>
                    <span className="block text-base font-semibold">Order via WhatsApp</span>
                    <span className="block text-sm text-white/80">Quick & easy ordering</span>
                  </div>
                </a>

                <a
                  href="https://instagram.com/miniurna"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-4 rounded-2xl font-medium hover:from-purple-600 hover:to-pink-600 transition-all duration-300 hover:shadow-lg hover:shadow-pink-500/25 group"
                >
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Instagram size={24} />
                  </div>
                  <div>
                    <span className="block text-base font-semibold">Order via Instagram</span>
                    <span className="block text-sm text-white/80">DM us on Instagram</span>
                  </div>
                </a>

                <a
                  href="mailto:miniurna@gmail.com"
                  className="flex items-center gap-4 bg-text-dark text-white px-6 py-4 rounded-2xl font-medium hover:bg-text-dark/90 transition-all duration-300 hover:shadow-lg group"
                >
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Mail size={24} />
                  </div>
                  <div>
                    <span className="block text-base font-semibold">Email Us</span>
                    <span className="block text-sm text-white/80">miniurna@gmail.com</span>
                  </div>
                </a>
              </div>
            </motion.div>

            {/* Right — Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="bg-white rounded-2xl p-8 md:p-10 shadow-sm border border-primary-light/20">
                <h3 className="text-xl font-heading font-semibold text-text-dark mb-6">Send a Message</h3>

                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-green-50 text-green-700 px-4 py-3 rounded-xl text-sm mb-6 border border-green-200"
                  >
                    Your email client should open with the message. Thank you!
                  </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-text-dark mb-1.5">
                      Your Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-primary-light/30 bg-cream/50 text-text-dark placeholder-text-light/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-text-dark mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-primary-light/30 bg-cream/50 text-text-dark placeholder-text-light/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-text-dark mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-primary-light/30 bg-cream/50 text-text-dark placeholder-text-light/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all resize-none"
                      placeholder="Your message..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 bg-primary text-white px-6 py-3.5 rounded-xl font-medium hover:bg-primary-dark transition-all duration-300 hover:shadow-lg hover:shadow-primary/25"
                  >
                    <Send size={18} />
                    Send Message
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16 md:py-24 bg-offwhite">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="text-primary font-medium text-sm tracking-widest uppercase mb-3 block">FAQ</span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-text-dark">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-white rounded-2xl border border-primary-light/20 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left"
                >
                  <span className="font-medium text-text-dark pr-4">{faq.q}</span>
                  <ChevronDown
                    size={20}
                    className={`text-primary shrink-0 transition-transform duration-300 ${
                      openFaq === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openFaq === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="px-6 pb-5"
                  >
                    <p className="text-text-light text-sm leading-relaxed">{faq.a}</p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
